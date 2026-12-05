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
  const [expanded, setExpanded] = useState(true);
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
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="w-full text-2xl md:text-3xl font-bold text-blue-400 dark:text-blue-300 mb-8">
        Experience
      </h2>

      <div className="border border-black/35 dark:border-white/40 p-5 md:p-6">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex flex-col md:flex-row w-full items-start justify-between gap-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/30 dark:border-white/35 bg-foreground">
              <FaGithub className="text-4xl text-background" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold text-foreground">
                Open Source Contributor
              </h3>
              <p className="text-sm font-bold text-blue-400 dark:text-blue-300">
                AOSSIE-Org, RocketChat
              </p>
            </div>
          </div>

          <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-3 shrink-0">
            <div className="flex w-full md:w-auto items-center md:items-end justify-between flex-row md:flex-col gap-1 md:gap-0 text-left md:text-right">
              <p className="text-sm md:text-base font-semibold text-foreground">
                Oct 2026 – Present
              </p>
              <p className="text-xs md:text-sm font-bold text-blue-400 dark:text-blue-300">
                Remote
              </p>
            </div>
            <ChevronUp
              size={16}
              className={`shrink-0 text-gray-400 transition-transform duration-200 ${
                expanded ? "rotate-0" : "rotate-180"
              }`}
            />
          </div>
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <ul className="mt-5 space-y-3 text-sm md:text-base text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2.5">
                  <ChevronRight
                    size={15}
                    className="mt-1 shrink-0 text-blue-400 dark:text-blue-300"
                  />
                  <span>
                    Made{" "}
                    <strong className="font-semibold text-blue-400 dark:text-blue-300">
                      {totalContributions > 0 ? totalContributions : "900+"}
                    </strong>{" "}
                    GitHub contributions in the last year, with{" "}
                    <strong className="font-semibold text-blue-400 dark:text-blue-300">
                      {totalPRs}
                    </strong>{" "}
                    pull requests across AOSSIE-Org &amp; RocketChat (
                    <strong className="font-semibold text-blue-400 dark:text-blue-300">
                      {mergedCount}
                    </strong>{" "}
                    merged{openCount > 0 ? `, ${openCount} open` : ""}).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ChevronRight
                    size={15}
                    className="mt-1 shrink-0 text-blue-400 dark:text-blue-300"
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
                    className="mt-1 shrink-0 text-blue-400 dark:text-blue-300"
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
                <div className="flex items-center justify-between border-y border-dashed border-black/35 dark:border-white/40 py-2.5 text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <FaGithub className="text-sm text-blue-400 dark:text-blue-300" />
                    <span className="font-bold text-blue-400 dark:text-blue-300">Open Source Contributions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => Open({ Merged: true, Open: false })}
                      className={`font-bold cursor-pointer text-purple-600 dark:text-purple-300 transition-opacity ${
                        Merged.Merged ? "underline underline-offset-4" : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      {mergedCount} Merged
                    </button>
                    <button
                      type="button"
                      onClick={() => Open({ Merged: false, Open: true })}
                      className={`font-bold cursor-pointer text-emerald-600 dark:text-emerald-300 transition-opacity ${
                        Merged.Open ? "underline underline-offset-4" : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      {openCount} Open
                    </button>
                  </div>
                </div>

                {orgEntries.length === 0 ? (
                  <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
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
                          <h4 className="border-b border-black/25 dark:border-white/30 pb-3 text-xl md:text-2xl font-bold tracking-tight text-foreground">
                            {org}
                          </h4>

                        <div className="divide-y divide-black/15 dark:divide-white/25">
                          {filteredPrs.length === 0 ? (
                            <p className="py-4 text-sm text-foreground dark:text-gray-200">
                              No {Merged.Merged ? "merged" : "open"} pull requests found for this organization.
                            </p>
                          ) : (
                            filteredPrs.map((pr) => {
                              const isOpen = openPrId === pr.id;
                              return (
                                <div key={pr.id} className="py-3.5">
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-start gap-3 min-w-0">
                                      {pr.status === "merged" ? (
                                        <GitMerge
                                          size={16}
                                          className="mt-1 shrink-0 text-purple-500 dark:text-purple-400"
                                        />
                                      ) : (
                                        <GitPullRequest
                                          size={16}
                                          className="mt-1 shrink-0 text-emerald-500 dark:text-emerald-400"
                                        />
                                      )}

                                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
                                        <Link
                                          href={pr.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-sm md:text-base font-medium text-foreground hover:text-blue-400 dark:hover:text-blue-300 transition-colors"
                                        >
                                          {pr.title}
                                        </Link>

                                        <Link
                                          href={pr.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-blue-400 dark:hover:text-blue-300 transition-colors"
                                        >
                                          <span className="font-bold text-blue-400 dark:text-blue-300">#{pr.number}</span>
                                          <ExternalLink size={12} className="font-bold text-blue-400 dark:text-blue-300"/>
                                        </Link>
                                      </div>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenPrId(isOpen ? null : pr.id)
                                      }
                                      aria-label="Toggle PR details"
                                      className="mt-0.5 shrink-0 text-gray-400 hover:text-foreground transition-colors cursor-pointer"
                                    >
                                      <ChevronDown
                                        size={16}
                                        className={`transition-transform duration-200 ${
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
                                          duration: 0.2,
                                          ease: "easeOut",
                                        }}
                                        className="overflow-hidden"
                                      >
                                        <div className="mt-2 pl-7 flex flex-wrap items-center gap-3 text-xs text-foreground dark:text-gray-200">
                                          <span>Repo: {pr.repo}</span>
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
