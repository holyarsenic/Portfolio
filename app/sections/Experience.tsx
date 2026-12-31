"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { GitHubPR } from "@/components/Github/github";

interface ExperienceProps {
  prs: GitHubPR[];
  totalContributions: number;
}

const formatPRDate = (iso: string) => {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
};

const Experience = ({ prs, totalContributions }: ExperienceProps) => {
  const [expanded, setExpanded] = useState(false);
  const [openPrId, setOpenPrId] = useState<number | null>(null);
  const [Merged, Open] = useState({ Merged: true, Open: false });

  const totalPRs = prs.length;
  const mergedCount = prs.filter((pr) => pr.status === "merged").length;
  const openCount = prs.filter((pr) => pr.status === "open").length;

  const groupedByOrg = prs.reduce<Record<string, GitHubPR[]>>((acc, pr) => {
    if (!acc[pr.org]) acc[pr.org] = [];
    acc[pr.org].push(pr);
    return acc;
  }, {});

  const orgEntries = Object.entries(groupedByOrg);

  return (
    <motion.section
      className="relative w-full overflow-hidden px-6 md:px-10 py-10"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <h2 className="w-full text-2xl md:text-3xl font-bold text-blue-400 dark:text-blue-300 mb-8">
        Experience
      </h2>

      <div className="rounded-2xl border-2 border-black/35 dark:border-white/40 px-4 py-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="grid w-full grid-cols-[auto_1fr_auto] md:grid-cols-[auto_1fr_auto_auto] items-center gap-x-3.5 gap-y-2 text-left cursor-pointer"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#d4d4d8] dark:border-[#3f3f46] bg-foreground">
            <FaGithub className="text-3xl text-background" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm md:text-base font-semibold leading-snug text-foreground">
              Open Source Contributor
            </h3>
            <p className="truncate text-xs md:text-sm font-medium leading-snug text-blue-400 dark:text-blue-300">
              AOSSIE-Org &middot; RocketChat
            </p>
          </div>

          <div className="col-span-3 order-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 md:col-span-1 md:order-3 md:block md:text-right">
            <p className="text-xs md:text-sm leading-snug text-foreground">
              <span className="font-semibold text-[#0284c7] dark:text-[#7dd3fc]">
                {totalContributions}
              </span>{" "}
              contributions &middot;{" "}
              <span className="font-semibold text-[#7c3aed] dark:text-[#c4b5fd]">
                {mergedCount}
              </span>{" "}
              merged &middot;{" "}
              <span className="font-semibold text-[#059669] dark:text-[#6ee7b7]">
                {openCount}
              </span>{" "}
              open
            </p>
            <p className="text-xs md:text-sm leading-snug text-[#71717a] dark:text-[#a1a1aa]">
              Oct 2026 – Present
            </p>
          </div>

          <ChevronUp
            size={16}
            className={`order-3 md:order-4 shrink-0 text-[#71717a] dark:text-[#a1a1aa] transition-transform duration-200 ${
              expanded ? "rotate-0" : "rotate-180"
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <ul className="mt-5 space-y-3 text-sm md:text-base text-[#3f3f46] dark:text-[#d4d4d8]">
                <li className="flex items-start gap-2.5">
                  <ChevronRight
                    size={15}
                    className="mt-1 shrink-0 text-[#0284c7] dark:text-[#7dd3fc]"
                  />
                  <span>
                    Made{" "}
                    <strong className="font-semibold text-[#0284c7] dark:text-[#7dd3fc]">
                      {totalContributions > 0 ? totalContributions : "900+"}
                    </strong>{" "}
                    GitHub contributions in the last year, with{" "}
                    <strong className="font-semibold text-[#0284c7] dark:text-[#7dd3fc]">
                      {totalPRs}
                    </strong>{" "}
                    pull requests across AOSSIE-Org &amp; RocketChat (
                    <strong className="font-semibold text-[#7c3aed] dark:text-[#c4b5fd]">
                      {mergedCount}
                    </strong>{" "}
                    merged
                    {openCount > 0 ? (
                      <>
                        {", "}
                        <strong className="font-semibold text-[#059669] dark:text-[#6ee7b7]">
                          {openCount}
                        </strong>{" "}
                        open
                      </>
                    ) : (
                      ""
                    )}
                    ).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight
                    size={15}
                    className="mt-1 shrink-0 text-[#0284c7] dark:text-[#7dd3fc]"
                  />
                  <span>
                    <strong className="font-semibold text-foreground">
                      AOSSIE-Org:
                    </strong>{" "}
                    Worked across Rein, PictoPy, DebateAI, and BabyNest —
                    cross-platform capture, GStreamer Linux audio sink
                    detection, Windows ARM64 setup scripts, and UI/RAG fixes.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight
                    size={15}
                    className="mt-1 shrink-0 text-[#0284c7] dark:text-[#7dd3fc]"
                  />
                  <span>
                    <strong className="font-semibold text-foreground">
                      RocketChat:
                    </strong>{" "}
                    Improved Rocket.Chat.Electron settings UX by handling empty
                    search states cleanly.
                  </span>
                </li>
              </ul>

              <div className="mt-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-y border-dashed border-[#d4d4d8] dark:border-[#3f3f46] py-2.5 text-xs md:text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <FaGithub className="text-sm text-[#0284c7] dark:text-[#7dd3fc]" />
                    <span className="font-bold text-[#0284c7] dark:text-[#7dd3fc]">
                      Open Source Contributions
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => Open({ Merged: true, Open: false })}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition-colors duration-150 ${
                        Merged.Merged
                          ? "bg-[#c4b5fd] text-black dark:bg-[#7c3aed] dark:text-white"
                          : "bg-[#e4e4e7] text-[#3f3f46] dark:bg-[#27272a] dark:text-[#d4d4d8]"
                      }`}
                    >
                      {mergedCount} Merged
                    </button>
                    <button
                      type="button"
                      onClick={() => Open({ Merged: false, Open: true })}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer transition-colors duration-150 ${
                        Merged.Open
                          ? "bg-[#6ee7b7] text-black dark:bg-[#059669] dark:text-white"
                          : "bg-[#e4e4e7] text-[#3f3f46] dark:bg-[#27272a] dark:text-[#d4d4d8]"
                      }`}
                    >
                      {openCount} Open
                    </button>
                  </div>
                </div>

                {orgEntries.length === 0 ? (
                  <p className="mt-4 text-sm text-[#71717a] dark:text-[#a1a1aa]">
                    Unable to load GitHub pull requests right now.
                  </p>
                ) : (
                  <div className="mt-6 space-y-8">
                    {orgEntries.map(([org, orgPrs]) => {
                      const filteredPrs = orgPrs.filter((pr) => {
                        if (Merged.Merged) {
                          return pr.status === "merged";
                        } else if (Merged.Open) {
                          return pr.status === "open";
                        }
                        return true;
                      });

                      return (
                        <div key={org}>
                          <h4 className="border-b border-[#e4e4e7] dark:border-[#27272a] pb-2.5 text-xl md:text-2xl font-bold tracking-tight text-foreground">
                            {org}
                          </h4>

                          <div className="divide-y divide-[#e4e4e7] dark:divide-[#27272a]">
                            {filteredPrs.length === 0 ? (
                              <p className="py-4 text-sm text-[#52525b] dark:text-[#a1a1aa]">
                                No {Merged.Merged ? "merged" : "open"} pull
                                requests found for this organization.
                              </p>
                            ) : (
                              filteredPrs.map((pr) => {
                                const isOpen = openPrId === pr.id;
                                const isMerged = pr.status === "merged";
                                const isClosed = pr.status === "closed";

                                const statusBadgeStyle = isMerged
                                  ? "bg-[#c4b5fd] text-black dark:bg-[#7c3aed] dark:text-white"
                                  : isClosed
                                    ? "bg-[#fda4af] text-black dark:bg-[#e11d48] dark:text-white"
                                    : "bg-[#6ee7b7] text-black dark:bg-[#059669] dark:text-white";

                                return (
                                  <div key={pr.id} className="py-3">
                                    <div className="flex items-start justify-between gap-3">
                                      <div className="flex items-start gap-3 min-w-0">
                                        <span
                                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${statusBadgeStyle}`}
                                        >
                                          {isMerged ? (
                                            <GitMerge size={13} />
                                          ) : isClosed ? (
                                            <GitPullRequestClosed size={13} />
                                          ) : (
                                            <GitPullRequest size={13} />
                                          )}
                                        </span>

                                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 min-w-0">
                                          <Link
                                            href={pr.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm md:text-base font-medium text-foreground hover:text-[#0284c7] dark:hover:text-[#7dd3fc] transition-colors"
                                          >
                                            {pr.title}
                                          </Link>

                                          <Link
                                            href={pr.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] dark:text-[#7dd3fc] hover:underline underline-offset-2"
                                          >
                                            <span>#{pr.number}</span>
                                            <ExternalLink size={11} />
                                          </Link>
                                        </div>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() =>
                                          setOpenPrId(isOpen ? null : pr.id)
                                        }
                                        aria-label="Toggle PR details"
                                        className="mt-1 shrink-0 text-[#71717a] dark:text-[#a1a1aa] hover:text-foreground transition-colors cursor-pointer"
                                      >
                                        <ChevronDown
                                          size={16}
                                          className={`transition-transform duration-150 ${
                                            isOpen ? "rotate-180" : "rotate-0"
                                          }`}
                                        />
                                      </button>
                                    </div>

                                    <AnimatePresence initial={false}>
                                      {isOpen && (
                                        <motion.div
                                          initial={{ opacity: 0, height: 0 }}
                                          animate={{ opacity: 1, height: "auto" }}
                                          exit={{ opacity: 0, height: 0 }}
                                          transition={{
                                            duration: 0.16,
                                            ease: "easeOut",
                                          }}
                                          className="overflow-hidden"
                                        >
                                          <div className="mt-2 pl-9 flex flex-wrap items-center gap-2.5 text-xs text-[#52525b] dark:text-[#a1a1aa]">
                                            <span className="font-medium text-foreground">
                                              Repo: {pr.repo}
                                            </span>
                                            <span>&middot;</span>
                                            <span>
                                              Opened {formatPRDate(pr.createdAt)}
                                            </span>
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default Experience;
