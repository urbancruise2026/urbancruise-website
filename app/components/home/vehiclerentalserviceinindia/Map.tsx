// ============================================================
// India Coverage Map — D3 + GSAP animated
// ============================================================
"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import * as topojson from "topojson-client";
import gsap from "gsap";
import type * as GeoJSON from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";

type WorldTopology = Topology<{ countries: GeometryCollection }>;
type CountryFeature = GeoJSON.Feature<
  GeoJSON.GeometryObject,
  GeoJSON.GeoJsonProperties
>;

const Map = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let isMounted = true;
    let resizeObserver: ResizeObserver | null = null;
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;

    const svgElement = svgRef.current;
    const containerElement = containerRef.current;

    if (!svgElement || !containerElement) return;

    const svg = d3.select(svgElement);

    const getResponsiveDimensions = () => {
      const rect = containerElement.getBoundingClientRect();
      return {
        width: Math.max(rect.width, 320),
        height: Math.max(rect.height, 250),
      };
    };

    const initMap = async () => {
      try {
        const topology = await d3.json<WorldTopology>(
          "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-10m.json"
        );
        if (!isMounted || !topology) return;

        const countries = topojson.feature(
          topology,
          topology.objects.countries
        ).features;

        const india = countries.find((country) => String(country.id) === "356");
        if (!india?.geometry) throw new Error("India not found");

        const projection = d3.geoMercator();

        const getProjectionExtent = (): [
          [number, number],
          [number, number]
        ] => {
          const { width } = getResponsiveDimensions();
          if (width < 480) return [[120, 45], [880, 500]];
          if (width < 1024) return [[105, 38], [895, 500]];
          return [[95, 30], [905, 505]];
        };

        projection.fitExtent(getProjectionExtent(), india);
        const path = d3.geoPath(projection);

        const worldLayer = d3.select<SVGGElement, d3.GeoPermissibleObjects>("#worldLayer");
        const routeLayer = d3.select("#routeLayer");
        const citiesLayer = d3.select("#citiesLayer");

        worldLayer.selectAll("*").remove();
        routeLayer.selectAll("*").remove();
        citiesLayer.selectAll("*").remove();

        worldLayer
          .selectAll<SVGPathElement, CountryFeature>("path")
          .data(countries)
          .join("path")
          .attr("class", (d) =>
            String(d.id) === "356"
              ? "world-country india-outline"
              : "world-country dim"
          )
          .attr("d", (d) => path(d))
          .attr("pathLength", 1)
          .attr("stroke-dasharray", 1)
          .attr("stroke-dashoffset", 1)
          .attr("opacity", 0);

        const indiaD = path(india);
        if (!indiaD) throw new Error("Unable to generate India path");

        const center = path.centroid(india);

        const indiaBaseEl = d3
          .select<SVGPathElement, unknown>("#indiaOutlineBase")
          .attr("d", indiaD);
        const indiaOutlineEl = d3
          .select<SVGPathElement, unknown>("#indiaOutline")
          .attr("d", indiaD);

        const indiaBaseLength = (indiaBaseEl.node() as SVGPathElement | null)?.getTotalLength?.() ?? 0;
        const indiaOutlineLength = (indiaOutlineEl.node() as SVGPathElement | null)?.getTotalLength?.() ?? 0;

        indiaBaseEl
          .attr("stroke-dasharray", indiaBaseLength)
          .attr("stroke-dashoffset", indiaBaseLength);
        indiaOutlineEl
          .attr("stroke-dasharray", indiaOutlineLength)
          .attr("stroke-dashoffset", indiaOutlineLength);

        d3.select("#indiaFill").attr("d", indiaD);
        d3.select("#indiaInner").attr("d", indiaD);

        const indiaIslandLayer = d3.select<SVGGElement, d3.GeoPermissibleObjects>(
          "#indiaIslandLayer"
        );
        indiaIslandLayer.selectAll("*").remove();

        const indiaGeometry = india.geometry;
        if (indiaGeometry.type === "MultiPolygon") {
          const islandFeatures = indiaGeometry.coordinates
            .filter((poly) => {
              const feature = {
                type: "Feature" as const,
                properties: {},
                geometry: { type: "Polygon" as const, coordinates: poly },
              };
              const bounds = path.bounds(feature);
              const width = bounds[1][0] - bounds[0][0];
              const height = bounds[1][1] - bounds[0][1];
              return width < 55 && height < 90;
            })
            .map((poly) => ({
              type: "Feature" as const,
              properties: {},
              geometry: { type: "Polygon" as const, coordinates: poly },
            }));

          indiaIslandLayer
            .selectAll<SVGPathElement, (typeof islandFeatures)[number]>("path")
            .data(islandFeatures)
            .join("path")
            .attr("class", "india-island-highlight")
            .attr("d", (d) => path(d))
            .attr("opacity", 0);
        }

        d3.select("#indiaPulse")
          .attr("cx", center[0])
          .attr("cy", center[1]);
        d3.select("#indiaPulse2")
          .attr("cx", center[0])
          .attr("cy", center[1]);

        const b = path.bounds(india);
        const [[x0, y0], [x1, y1]] = b;
        const { width } = getResponsiveDimensions();

        let pad = 34;
        if (width < 375) pad = 28;
        else if (width < 480) pad = 30;
        else if (width < 1024) pad = 32;

        const indiaViewBox = {
          x: x0 - pad,
          y: y0 - pad,
          w: x1 - x0 + pad * 2,
          h: y1 - y0 + pad * 2,
        };

        const cities = [
          { name: "Gurugram", slug: "gurugram", lon: 77.1025, lat: 28.7041, dx: 8, dy: -6 },
          { name: "Delhi", slug: "delhi", lon: 77.0266, lat: 28.4595, dx: 8, dy: 8 },
          { name: "Mumbai", slug: "mumbai", lon: 72.8777, lat: 19.076, dx: 8, dy: -5 },
          { name: "Pune", slug: "pune", lon: 73.8567, lat: 18.5204, dx: 8, dy: 9 },
        ];

        const cityPts = cities.map((city) => {
          const point = projection([city.lon, city.lat]);
          if (!point) throw new Error(`Unable to project ${city.name}`);
          return { ...city, x: point[0], y: point[1] };
        });

        const routePts: [number, number][] = cityPts.map((city) => [city.x, city.y]);

        const routePath = d3
          .line<[number, number]>()
          .curve(d3.curveCatmullRom.alpha(0.7))(routePts);

        if (routePath) {
          routeLayer
            .append("path")
            .attr("class", "route")
            .attr("d", routePath)
            .attr("pathLength", 1)
            .attr("stroke-dasharray", 1)
            .attr("stroke-dashoffset", 1);
        }

        routePts.forEach(([x, y]) => {
          routeLayer
            .append("circle")
            .attr("class", "route-dot")
            .attr("cx", x)
            .attr("cy", y)
            .attr("r", 1.2);
        });

        const groups = cityPts.map((city) => {
          const group = citiesLayer
            .append("g")
            .attr("class", "pin-group")
            .attr("transform", `translate(${city.x}, ${city.y})`)
            .attr("opacity", 0)
            .attr("scale", 0)
            .attr("role", "link")
            .attr("tabindex", 0)
            .attr("aria-label", `Go to ${city.name} page`)
            .on("click", () => {
              window.location.assign(
                new URL(`/${city.slug}`, window.location.origin).toString()
              );
            })
            .on("keydown", (event: KeyboardEvent) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                window.location.assign(
                  new URL(`/${city.slug}`, window.location.origin).toString()
                );
              }
            });

          group.append("circle").attr("class", "pin-halo").attr("r", 5);
          group.append("circle").attr("class", "pin-pulse p1").attr("r", 2.5);
          group.append("circle").attr("class", "pin-pulse p2").attr("r", 2.5);
          group.append("circle").attr("class", "pin-head").attr("r", 2.8);
          group.append("circle").attr("class", "pin-core").attr("r", 1);
          group
            .append("line")
            .attr("class", "pin-stem")
            .attr("x1", 0)
            .attr("y1", 2.4)
            .attr("x2", 0)
            .attr("y2", 5);
          group
            .append("line")
            .attr("class", "city-label-line")
            .attr("x1", 5)
            .attr("y1", 0)
            .attr("x2", 7)
            .attr("y2", 0);
          group
            .append("text")
            .attr("class", "city-label")
            .attr("x", city.dx)
            .attr("y", city.dy)
            .text(city.name);

          return group;
        });

        const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
        const worldNodes = worldLayer.selectAll("path").nodes();

        tl.to(
          worldNodes,
          {
            duration: 1.65,
            opacity: 1,
            strokeDashoffset: 0,
            stagger: { each: 0.008, from: "center" },
            ease: "power2.out",
          },
          0
        )
          .to(worldNodes, { duration: 0.55, attr: { "stroke-width": 0.9 }, ease: "sine.inOut" }, 1.05)
          .to(
            "#map",
            {
              duration: 1.65,
              attr: {
                viewBox: `${indiaViewBox.x} ${indiaViewBox.y} ${indiaViewBox.w} ${indiaViewBox.h}`,
              },
              ease: "power3.inOut",
            },
            2.05
          )
          .to(worldNodes, { duration: 1.1, opacity: 0.12, ease: "power2.inOut" }, 2.35)
          .to("#indiaFill", { duration: 0.7, opacity: 1, ease: "power2.out" }, 3.72)
          .to(
            "#indiaOutlineBase",
            { duration: 1.05, opacity: 1, strokeDashoffset: 0, ease: "power2.inOut" },
            3.78
          )
          .to(
            "#indiaOutline",
            { duration: 1.05, opacity: 1, strokeDashoffset: 0, ease: "power2.inOut" },
            3.82
          )
          .to(
            "#indiaIslandLayer path",
            { duration: 0.9, opacity: 1, stagger: 0.04, ease: "power2.out" },
            4.0
          )
          .to("#indiaInner", { duration: 0.6, opacity: 1, ease: "power2.out" }, 4.25)
          .to(
            "#indiaPulse",
            { duration: 0.9, opacity: 0.6, attr: { r: 22 }, ease: "power2.out" },
            4.08
          )
          .to(
            "#indiaPulse",
            { duration: 0.55, opacity: 0, attr: { r: 38 }, ease: "power2.out" },
            4.42
          )
          .to(
            "#indiaPulse2",
            { duration: 0.9, opacity: 0.4, attr: { r: 30 }, ease: "power2.out" },
            4.28
          )
          .to(
            "#indiaPulse2",
            { duration: 0.55, opacity: 0, attr: { r: 48 }, ease: "power2.out" },
            4.62
          )
          .to(
            routeLayer.select(".route").node(),
            { duration: 1.6, opacity: 1, strokeDashoffset: 0, ease: "power2.inOut" },
            4.8
          );

        groups.forEach((group, index) => {
          const time = 5 + index * 0.7;

          tl.to(
            group.node(),
            { duration: 0.38, opacity: 1, scale: 0.82, ease: "back.out(2.4)" },
            time
          )
            .to(group.node(), { duration: 0.18, scale: 1.08, ease: "power2.out" }, time + 0.38)
            .to(group.node(), { duration: 0.18, scale: 1, ease: "power2.inOut" }, time + 0.56)
            .to(
              group.select(".pin-stem").node(),
              { duration: 0.18, opacity: 1, ease: "power2.out" },
              time + 0.12
            )
            .to(
              group.select(".city-label-line").node(),
              { duration: 0.22, opacity: 1, ease: "power2.out" },
              time + 0.22
            )
            .to(
              group.select(".pin-pulse.p1").node(),
              { duration: 0.7, opacity: 0.7, attr: { r: 8 }, ease: "power2.out" },
              time + 0.1
            )
            .to(
              group.select(".pin-pulse.p1").node(),
              { duration: 0.35, opacity: 0, ease: "power1.out" },
              time + 0.55
            )
            .to(
              group.select(".pin-pulse.p2").node(),
              { duration: 0.8, opacity: 0.35, attr: { r: 11 }, ease: "power2.out" },
              time + 0.25
            )
            .to(
              group.select(".pin-pulse.p2").node(),
              { duration: 0.35, opacity: 0, ease: "power1.out" },
              time + 0.72
            )
            .to(
              group.select(".pin-halo").node(),
              { duration: 0.45, opacity: 0.28, ease: "power2.out" },
              time
            )
            .to(
              group.select(".pin-halo").node(),
              { duration: 0.65, opacity: 0, ease: "power2.out" },
              time + 0.4
            );
        });

        tl.to("#indiaOutlineBase", { duration: 0.35, opacity: 1 }, 6.95).to(
          "#indiaOutline",
          { duration: 0.35, opacity: 1 },
          6.95
        );

        tl.to("#finalTitle", { duration: 0.6, opacity: 0.8, ease: "power2.out" }, 7.8).to(
          "#finalSub",
          { duration: 0.5, opacity: 1, ease: "power2.out" },
          8.0
        );

        groups.forEach((group, index) => {
          gsap.to(group.select(".pin-core").node(), {
            duration: 1.4,
            opacity: 0.55,
            repeat: -1,
            yoyo: true,
            delay: index * 0.15,
            ease: "sine.inOut",
          });
        });

        const updateResponsiveMap = () => {
          if (!isMounted) return;
          const { width } = getResponsiveDimensions();

          let extent: [[number, number], [number, number]];
          if (width < 375) extent = [[130, 55], [870, 490]];
          else if (width < 480) extent = [[120, 45], [880, 500]];
          else if (width < 768) extent = [[115, 40], [885, 500]];
          else if (width < 1024) extent = [[105, 38], [895, 500]];
          else extent = [[95, 30], [905, 505]];

          projection.fitExtent(extent, india);

          const updatedIndiaPath = path(india);
          if (!updatedIndiaPath) return;
          const updatedCenter = path.centroid(india);

          d3.select("#indiaFill").attr("d", updatedIndiaPath);
          d3.select("#indiaInner").attr("d", updatedIndiaPath);
          d3.select("#indiaOutlineBase").attr("d", updatedIndiaPath);
          d3.select("#indiaOutline").attr("d", updatedIndiaPath);
          d3.select("#indiaPulse").attr("cx", updatedCenter[0]).attr("cy", updatedCenter[1]);
          d3.select("#indiaPulse2").attr("cx", updatedCenter[0]).attr("cy", updatedCenter[1]);

          worldLayer
            .selectAll<SVGPathElement, d3.GeoPermissibleObjects>("path")
            .attr("d", (d) => path(d));
          indiaIslandLayer
            .selectAll<SVGPathElement, d3.GeoPermissibleObjects>("path")
            .attr("d", (d) => path(d));

          cityPts.forEach((city, index) => {
            const point = projection([city.lon, city.lat]);
            if (!point) return;
            city.x = point[0];
            city.y = point[1];
            groups[index].attr("transform", `translate(${city.x}, ${city.y})`);
          });

          const updatedRoutePts = cityPts.map((city) => [city.x, city.y]) as [number, number][];
          const updatedRoutePath = d3
            .line<[number, number]>()
            .curve(d3.curveCatmullRom.alpha(0.7))(updatedRoutePts);

          if (updatedRoutePath) {
            routeLayer.select(".route").attr("d", updatedRoutePath);
          }

          routeLayer.selectAll(".route-dot").each(function (_, index) {
            const point = updatedRoutePts[index];
            if (!point) return;
            d3.select(this).attr("cx", point[0]).attr("cy", point[1]);
          });
        };

        resizeObserver = new ResizeObserver(() => {
          if (resizeTimeout) clearTimeout(resizeTimeout);
          resizeTimeout = setTimeout(() => updateResponsiveMap(), 100);
        });
        resizeObserver.observe(containerElement);

        updateResponsiveMap();
      } catch (error) {
        console.error("Error loading map:", error);
      }
    };

    initMap();

    return () => {
      isMounted = false;
      if (resizeTimeout) clearTimeout(resizeTimeout);
      if (resizeObserver) resizeObserver.disconnect();
      if (svgElement) gsap.killTweensOf(svgElement.querySelectorAll("*"));
      gsap.killTweensOf(svgElement);
      svg.selectAll("*").interrupt();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="map-section"
      aria-label="Urban Cruise India network with full border and city outlines"
    >
      <div className="map-wrap">
        <svg
          ref={svgRef}
          id="map"
          viewBox="0 0 1000 550"
          preserveAspectRatio="xMidYMid meet"
          role="group"
          aria-label="Clickable city locations"
        >
          <defs>
            <filter id="greenGlow" x="-300%" y="-300%" width="600%" height="600%">
              <feGaussianBlur stdDeviation="2.1" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="indiaFillGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
            <filter id="largeGlow" x="-300%" y="-300%" width="600%" height="600%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="softGlow" x="-300%" y="-300%" width="600%" height="600%">
              <feGaussianBlur stdDeviation="15" />
            </filter>
          </defs>

          <g id="worldLayer"></g>

          <g id="indiaLayer">
            <path id="indiaFill" className="india-fill" opacity="0" />
            <path id="indiaOutlineBase" className="india-outline-base" opacity="0" pathLength="1" />
            <path id="indiaOutline" className="india-outline-highlight" opacity="0" pathLength="1" />
            <g id="indiaIslandLayer"></g>
            <path id="indiaInner" className="india-inner" opacity="0" />
            <circle id="indiaPulse" className="india-ripple" r="10" />
            <circle id="indiaPulse2" className="india-ripple" r="10" />
          </g>

          <g id="routeLayer"></g>
          <g id="citiesLayer"></g>

          <g id="finalCopy">
            <text id="finalTitle" className="final-title" x="500" y="510" textAnchor="middle">
              URBAN CRUISE · INDIA NETWORK
            </text>
            <text id="finalSub" className="final-sub" x="500" y="523" textAnchor="middle">
              GURUGRAM · DELHI · MUMBAI · PUNE
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default Map;
