"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DraftingLabel } from "@/components/gdg/drafting-label";
import { useLiveTeamArchive } from "@/lib/live-data";
import { cn } from "@/lib/utils";
import { TeamYearLinks } from "@/components/gdg/team-year-links";

function CurrentTeamLink() {
  return (
    <Link
      href="/team"
      className="inline-flex items-center gap-2 rounded-full border border-[#d6cdbb] bg-[#f9f5ec] px-4 py-2 text-[13px] font-semibold text-[#1e1c19] transition-colors hover:bg-[#efe8d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#24211c]"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Back to Current Team
    </Link>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function formatBranchLabel(branch: string, cohort: string): string {
  const clean = branch.trim();
  if (!clean) return "";
  if (clean.includes("'")) return clean;
  const match = /^(\d{4})-(\d{2})$/.exec(cohort.trim());
  if (!match) return clean;
  const gradYear = Number(match[2]) + 1;
  return `${clean}'${String(gradYear).padStart(2, "0")}`;
}

function formatCohortLabel(cohort: string): string {
  return cohort.replace("-", "–");
}

export function TeamArchiveView() {
  const cohorts = useLiveTeamArchive();
  const selectedCohort = useSearchParams().get("year");

  const active =
    cohorts.find((c) => c.cohort === selectedCohort) ?? cohorts[0];

  if (!active) {
    return (
      <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
        <CurrentTeamLink />
        <p className="mt-4 text-[15px] text-[#5c554b] dark:text-[#b7aea0]">
          No archived teams yet.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      <div className="mb-10 border-b border-[#dfd7c7] pb-8 dark:border-[#2a2620]">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <DraftingLabel>GDG HBTU · TEAM ARCHIVE</DraftingLabel>
            <h1 className="font-serif text-[32px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[42px] dark:text-[#f3ede0]">
              Core Team {formatCohortLabel(active.cohort)}
            </h1>
            <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
              Former organizers and domain leads who built and grew Google
              Developer Group on Campus at HBTU Kanpur.
            </p>
          </div>

          {active.announcementUrl ? (
            <a
              href={active.announcementUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-[4px] border border-[#dcd4c3] bg-[#f9f5ec] px-4 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-[#1e1c19] uppercase transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
            >
              <span>View Post</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          ) : null}
        </div>

        <nav
          aria-label="Team years"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <TeamYearLinks cohorts={cohorts} selected={active.cohort} />
          <div className="w-full sm:ml-auto sm:w-auto">
            <CurrentTeamLink />
          </div>
        </nav>
      </div>

      <ul
        className={cn(
          "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
          active.members.length % 3 !== 0 && "xl:grid-cols-4"
        )}
      >
        {active.members.map((member) => {
          const slideHref =
            member.announcementUrl && member.slide
              ? `${member.announcementUrl}?img_index=${member.slide}`
              : member.announcementUrl;

          const cardImage = (
            <div className="mx-auto mt-3 aspect-square w-3/4 max-w-[220px] overflow-hidden rounded-full bg-[#ede5d4]/55 dark:bg-[#131210]">
              {member.image ? (
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex size-full items-center justify-center font-serif text-[40px] font-bold text-[#7a7265] dark:text-[#9e9587]">
                  {member.name
                    .split(/\s+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((part) => part[0]?.toUpperCase() ?? "")
                    .join("")}
                </div>
              )}
            </div>
          );

          return (
            <li
              key={member.id}
              className="group flex flex-col overflow-hidden rounded-[10px] border border-[#dcd4c3] bg-[#f9f5ec] p-2.5 transition-all hover:border-[#bfb5a2] hover:shadow-[0_10px_26px_rgba(38,30,18,0.08)] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:hover:border-[#443d34] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
            >
              {slideHref ? (
                <a
                  href={slideHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
                >
                  {cardImage}
                </a>
              ) : (
                cardImage
              )}

              <div className="flex flex-1 flex-col justify-between px-2 pb-1.5 pt-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: member.accentColor }}
                      aria-hidden="true"
                    />
                    <h2 className="break-words text-[16px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
                      {member.name}
                    </h2>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-snug text-[#4a443c] dark:text-[#cfc7b8]">
                    {member.role}
                  </p>
                </div>

                {(() => {
                  const branchLabel = formatBranchLabel(
                    member.branch,
                    member.cohort
                  );
                  if (!branchLabel && !member.linkedinHref) return null;
                  return (
                    <div className="mt-4 flex items-center justify-between border-t border-[#e5dece] pt-3 dark:border-[#2a2620]">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#7a7265] uppercase dark:text-[#9e9587]">
                        {branchLabel}
                      </span>

                      {member.linkedinHref ? (
                        <a
                          href={member.linkedinHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn profile`}
                          className="inline-flex size-8 items-center justify-center rounded-[4px] bg-[#0a66c2] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#08529c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
                        >
                          <LinkedInIcon />
                        </a>
                      ) : null}
                    </div>
                  );
                })()}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
