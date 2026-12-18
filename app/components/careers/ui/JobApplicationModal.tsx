"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  FaBullhorn,
  FaBriefcase,
  FaCloudUploadAlt,
  FaCalculator,
  FaCogs,
} from "react-icons/fa";

import { formatLocationName } from "@/app/lib/location";
import type { CareerOpening } from "./careerRoles";

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const ACCEPTED_RESUME_EXTENSIONS = ["pdf", "doc", "docx"];

interface JobApplicationModalProps {
  opening: CareerOpening;
  location: string;
  onClose: () => void;
}

export default function JobApplicationModal({
  opening,
  location,
  onClose,
}: JobApplicationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [resumeName, setResumeName] = useState("");
  const [resumeError, setResumeError] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const cityName = formatLocationName(location);
  const ApplicationIcon =
    opening.applicationIcon === "marketing"
      ? FaBullhorn
      : opening.applicationIcon === "operations"
        ? FaCogs
        : opening.applicationIcon === "finance"
          ? FaCalculator
        : FaBriefcase;

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusableElements =
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]'
        );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [onClose]);

  function handleResumeChange(file: File | undefined) {
    setResumeError("");
    setResumeName("");
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!extension || !ACCEPTED_RESUME_EXTENSIONS.includes(extension)) {
      setResumeError("Upload a PDF, DOC or DOCX file.");
      return;
    }

    if (file.size > MAX_RESUME_SIZE) {
      setResumeError("The resume must be 5 MB or smaller.");
      return;
    }

    setResumeName(file.name);
  }

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-[#142236]/80 p-3 sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-modal-title"
        aria-describedby="application-modal-description"
        className="relative max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close application form"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-lg font-semibold text-[#142236] transition hover:bg-slate-200"
        >
          ×
        </button>

        <div className="flex items-start gap-3 pr-10">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#03C35E]/15 text-[#03C35E]">
            <ApplicationIcon aria-hidden />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#03C35E]">
              Urban Cruise Careers
            </p>
            <h2
              id="application-modal-title"
              className="mt-1 font-serif text-xl font-bold text-[#142236]"
            >
              Apply for {opening.applicationTitle ?? opening.title}
            </h2>
            <p
              id="application-modal-description"
              className="mt-1 font-serif text-sm text-slate-500"
            >
              {opening.applicationDescription ??
                "Tell us a little about yourself and our team will get back to you."}
            </p>
          </div>
        </div>

        <form
          className="mt-5 grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="block text-xs font-semibold text-[#142236]">
            Full Name <span className="text-red-600">*</span>
            <input
              name="fullName"
              type="text"
              autoComplete="name"
              required
              placeholder="Enter your full name"
              className="mt-1.5 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm font-normal outline-none transition focus:border-[#03C35E] focus:ring-2 focus:ring-[#03C35E]/20"
            />
          </label>

          <label className="block text-xs font-semibold text-[#142236]">
            Email Address <span className="text-red-600">*</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Enter your email"
              className="mt-1.5 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm font-normal outline-none transition focus:border-[#03C35E] focus:ring-2 focus:ring-[#03C35E]/20"
            />
          </label>

          <label className="block text-xs font-semibold text-[#142236]">
            Mobile Number <span className="text-red-600">*</span>
            <input
              name="mobileNumber"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="[0-9]{10}"
              maxLength={10}
              required
              value={mobileNumber}
              onChange={(event) =>
                setMobileNumber(event.target.value.replace(/\D/g, "").slice(0, 10))
              }
              placeholder="Enter 10-digit mobile number"
              title="Enter a 10-digit mobile number"
              className="mt-1.5 h-9 w-full rounded-lg border border-slate-300 px-3 text-sm font-normal outline-none transition focus:border-[#03C35E] focus:ring-2 focus:ring-[#03C35E]/20"
            />
          </label>

          <label className="block text-xs font-semibold text-[#142236]">
            Position
            <input
              name="position"
              type="text"
              value={opening.title}
              readOnly
              className="mt-1.5 h-9 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-normal text-slate-600 outline-none"
            />
          </label>

          <div className="sm:col-span-2">
            <label
              htmlFor="application-resume"
              className="block text-xs font-semibold text-[#142236]"
            >
              Upload Resume <span className="text-red-600">*</span>
            </label>
            <label
              htmlFor="application-resume"
              className="mt-1.5 flex min-h-[74px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-center transition hover:border-[#03C35E] focus-within:border-[#03C35E]"
            >
              <FaCloudUploadAlt
                aria-hidden
                className="text-lg text-[#03C35E]"
              />
              <span className="mt-1 text-xs text-[#142236]">
                {resumeName || "Upload your resume"}
              </span>
              <span className="mt-1 text-[10px] text-slate-500">
                PDF, DOC or DOCX · Maximum 5 MB
              </span>
            </label>
            <input
              id="application-resume"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              required
              className="sr-only"
              onChange={(event) =>
                handleResumeChange(event.currentTarget.files?.[0])
              }
            />
            {resumeError && (
              <p role="alert" className="mt-1 text-xs text-red-600">
                {resumeError}
              </p>
            )}
          </div>

          <label className="block text-xs font-semibold text-[#142236] sm:col-span-2">
            Message
            <textarea
              name="message"
              rows={2}
              placeholder={
                opening.applicationMessagePlaceholder ??
                "Tell us something about yourself..."
              }
              className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-sm font-normal outline-none transition focus:border-[#03C35E] focus:ring-2 focus:ring-[#03C35E]/20"
            />
          </label>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled
              className="w-full cursor-not-allowed rounded-lg bg-[#03C35E] px-4 py-3 text-sm font-semibold text-[#142236] opacity-70"
              title="Application submission is not connected yet"
            >
              Submit Application
            </button>
            <p className="mt-2 text-center text-xs leading-5 text-[#029A4A]">
              Online application submission is not enabled yet. You can contact
              our {cityName} team through the{" "}
              <Link
                href={`/${location}/contact-us`}
                className="font-semibold underline underline-offset-2"
              >
                city contact form
              </Link>
              .
            </p>
            <p className="mt-2 text-center font-serif text-sm leading-5 text-slate-400">
              By submitting this form, you agree to be contacted by Urban Cruise
              regarding this job application.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
