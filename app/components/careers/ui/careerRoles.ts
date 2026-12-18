export interface CareerOpening {
  title: string;
  positions: number;
  skills: readonly string[];
  description: string;
  applicationTitle?: string;
  applicationDescription?: string;
  applicationMessagePlaceholder?: string;
  applicationIcon?: "briefcase" | "marketing" | "operations" | "finance";
}

export const CAREER_DEPARTMENTS = [
  {
    id: "sales",
    slug: "career-sales-jobs",
    title: "Sales",
    pageTitle: "Sales",
    description:
      "Connect with customers, understand their travel needs and drive business growth.",
    openings: [
      {
        title: "Sales Executive",
        positions: 5,
        skills: [
          "Communication",
          "Negotiation",
          "Customer Handling",
          "Follow-up",
        ],
        description:
          "Connect with customers, understand their travel requirements, share suitable quotations and convert leads into bookings while achieving monthly targets.",
      },
      {
        title: "Pre Sales",
        positions: 3,
        skills: [
          "Lead Handling",
          "Calling",
          "Quotation Support",
          "CRM",
        ],
        description:
          "Handle incoming enquiries, understand customer requirements, prepare initial quotations and pass qualified leads to the sales team.",
      },
      {
        title: "Senior Sales Executive",
        positions: 2,
        skills: [
          "Negotiation",
          "Closing Deals",
          "Client Handling",
          "Target Ownership",
        ],
        description:
          "Handle larger and corporate opportunities, negotiate pricing, close high-value bookings and guide junior sales executives.",
      },
    ],
  },
  {
    id: "it",
    slug: "it-career-at-urban-cruise",
    title: "IT",
    pageTitle: "IT",
    description:
      "Build technology, products and digital systems that power Urban Cruise.",
    openings: [
      {
        title: "Web App Developer",
        positions: 2,
        skills: [
          "JavaScript",
          "React / Node.js",
          "APIs",
          "Database (MySQL / MongoDB)",
        ],
        description:
          "Build and maintain scalable web applications, develop APIs, work with databases and create reliable digital solutions for business operations.",
      },
      {
        title: "Website Developer",
        positions: 2,
        skills: [
          "HTML",
          "CSS",
          "JavaScript",
          "WordPress",
          "Responsive Design",
        ],
        description:
          "Design, develop and maintain responsive websites and landing pages, improve page performance and keep the website updated and SEO friendly.",
      },
      {
        title: "Mobile App Developer",
        positions: 1,
        skills: [
          "Flutter / React Native",
          "REST APIs",
          "Firebase",
          "App Store Publishing",
        ],
        description:
          "Develop and maintain Android and iOS mobile applications, integrate APIs and deliver smooth, user-friendly app experiences.",
      },
    ],
  },
  {
    id: "human-resources",
    slug: "hr-career-at-urban-cruise",
    title: "Human Resources",
    pageTitle: "Human Resources",
    description:
      "Build teams, support people and create a workplace where talent can thrive.",
    openings: [
      {
        title: "HR Executive",
        positions: 2,
        skills: [
          "Communication",
          "Recruitment",
          "Onboarding",
          "HR Operations",
        ],
        description:
          "Support recruitment, coordinate interviews and onboarding, maintain employee records and assist with day-to-day HR operations and employee engagement activities.",
        applicationDescription:
          "Share your details and we'll get in touch with you.",
      },
      {
        title: "Senior HR Executive",
        positions: 1,
        skills: [
          "Talent Acquisition",
          "Employee Relations",
          "HR Policies",
          "Team Handling",
        ],
        description:
          "Own end-to-end hiring, manage employee relations and HR policies, drive engagement and performance processes and guide junior HR team members.",
        applicationDescription:
          "Share your details and we'll get in touch with you.",
      },
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing-career-at-urban-cruise",
    title: "Digital Marketing",
    pageTitle: "Digital Marketing",
    description:
      "Grow our online presence through content, campaigns, SEO and digital experiences.",
    openings: [
      {
        title: "Social Media Executive",
        positions: 1,
        skills: [
          "Social Media Marketing",
          "Content Planning",
          "Canva",
          "Instagram & Facebook",
        ],
        description:
          "Plan and publish engaging content across social platforms, grow audience engagement, run social campaigns and track performance.",
        applicationDescription:
          "Tell us a little about your marketing experience.",
        applicationMessagePlaceholder: "Tell us about your experience...",
        applicationIcon: "marketing",
      },
      {
        title: "Social Media Intern",
        positions: 1,
        skills: [
          "Creativity",
          "Content Ideas",
          "Social Media Platforms",
          "Willingness to Learn",
        ],
        description:
          "Assist the social media team with content ideas, post creation, scheduling and engagement while learning how social campaigns work.",
        applicationDescription:
          "Tell us a little about your marketing experience.",
        applicationMessagePlaceholder: "Tell us about your experience...",
        applicationIcon: "marketing",
      },
      {
        title: "SEO Executive",
        positions: 1,
        skills: [
          "On-Page SEO",
          "Keyword Research",
          "Google Analytics",
          "Search Console",
        ],
        description:
          "Improve website rankings and organic traffic through keyword research, on-page optimisation, content updates and performance reporting.",
        applicationDescription:
          "Tell us a little about your marketing experience.",
        applicationMessagePlaceholder: "Tell us about your experience...",
        applicationIcon: "marketing",
      },
      {
        title: "SEO Intern",
        positions: 1,
        skills: [
          "SEO Basics",
          "Keyword Research",
          "Content Writing",
          "Eagerness to Learn",
        ],
        description:
          "Support the SEO team with keyword research, on-page updates, content optimisation and basic ranking and traffic reports.",
        applicationDescription:
          "Tell us a little about your marketing experience.",
        applicationMessagePlaceholder: "Tell us about your experience...",
        applicationIcon: "marketing",
      },
      {
        title: "Graphic Executive",
        positions: 1,
        skills: [
          "Photoshop",
          "Illustrator",
          "Canva",
          "Creative Design",
        ],
        description:
          "Design social media creatives, banners, ads and marketing material that stay consistent with the Urban Cruise brand.",
        applicationDescription:
          "Tell us a little about your marketing experience.",
        applicationMessagePlaceholder: "Tell us about your experience...",
        applicationIcon: "marketing",
      },
      {
        title: "Graphic Intern",
        positions: 1,
        skills: [
          "Canva",
          "Photoshop Basics",
          "Creativity",
          "Willingness to Learn",
        ],
        description:
          "Assist the design team in creating social media posts, banners and promotional creatives while building hands-on design experience.",
        applicationDescription:
          "Tell us a little about your marketing experience.",
        applicationMessagePlaceholder: "Tell us about your experience...",
        applicationIcon: "marketing",
      },
    ],
  },
  {
    id: "operations",
    slug: "operations-career-at-urban-cruise",
    title: "Operations",
    pageTitle: "Operations",
    description:
      "Make every journey smooth by coordinating vehicles, partners and travel operations.",
    openings: [
      {
        title: "Operations Executive",
        positions: 1,
        skills: [
          "Operations Coordination",
          "Vendor Management",
          "Customer Support",
          "Problem Solving",
        ],
        description:
          "Coordinate vehicle and travel operations, support customers and drivers, resolve day-to-day service issues and help ensure every journey runs smoothly.",
        applicationTitle: "Operations",
        applicationDescription: "Share your details and we'll get in touch.",
        applicationMessagePlaceholder:
          "Tell us about your operations experience...",
        applicationIcon: "operations",
      },
    ],
  },
  {
    id: "accounts-finance",
    slug: "finance-accountant-career-at-urban-cruise",
    title: "Accounts & Finance",
    pageTitle: "Finance & Accountant",
    description:
      "Manage financial operations, reporting, accounting and business controls.",
    openings: [
      {
        title: "Senior Accounts Executive",
        positions: 2,
        skills: [
          "Accounting",
          "Tally",
          "Excel",
          "Billing & Reconciliation",
        ],
        description:
          "Manage day-to-day accounting and bookkeeping, handle billing and payments, support reconciliation and financial reporting, and guide junior accounts team members.",
        applicationTitle: "Finance & Accountant",
        applicationDescription: "Share your details and we'll get in touch.",
        applicationMessagePlaceholder:
          "Tell us about your accounting experience...",
        applicationIcon: "finance",
      },
    ],
  },
] as const;

export type CareerDepartment = (typeof CAREER_DEPARTMENTS)[number];

export function getCareerDepartmentBySlug(
  slug: string
): CareerDepartment | undefined {
  return CAREER_DEPARTMENTS.find((department) => department.slug === slug);
}
