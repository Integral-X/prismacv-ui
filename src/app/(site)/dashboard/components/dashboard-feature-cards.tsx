"use client";

import Link from "next/link";
import { ArrowUpRight, Compass, Target } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CvListItem } from "@/modules/cv/data/mappers";
import type { Job, JobStatus } from "@/modules/jobs/data/mappers";
import {
  EXPATDE_RELOCATION_TOOLS,
  EXPATDE_SITE_URL,
} from "@/shared/config/brand";

import { DashboardSurfaceCard } from "./dashboard-surface-card";

interface DashboardFeatureCardsProps {
  jobs: Job[];
  cvs: CvListItem[];
}

const JOB_STATUS_STYLES: Record<
  JobStatus,
  { label: string; className: string }
> = {
  saved: {
    label: "Saved",
    className: "border-subtle text-content-secondary",
  },
  applied: {
    label: "Applied",
    className: "border-primary/30 bg-primary/10 text-primary",
  },
  interview: {
    label: "Interview",
    className: "border-feedback-info/30 bg-feedback-info/15 text-feedback-info",
  },
  offer: {
    label: "Offer",
    className:
      "border-feedback-success/30 bg-feedback-success/15 text-feedback-success",
  },
  rejected: {
    label: "Rejected",
    className:
      "border-feedback-error/30 bg-feedback-error/15 text-feedback-error",
  },
};

const CV_STATUS_STYLES: Record<
  CvListItem["status"],
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "border-subtle text-content-secondary",
  },
  published: {
    label: "In Progress",
    className: "border-primary/30 bg-primary/10 text-primary",
  },
};

function SectionLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
    >
      {label}
      <ArrowUpRight className="size-4" aria-hidden />
    </Link>
  );
}

export function DashboardFeatureCards({
  jobs,
  cvs,
}: DashboardFeatureCardsProps) {
  const recentJobs = jobs.slice(0, 2);
  const recentCvs = cvs.slice(0, 2);
  const latestCv = cvs[0];
  const latestJob = jobs[0];

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <DashboardSurfaceCard className="p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-content-primary">
            ATS Match Scorer
          </h3>
          <SectionLink href="/ats-scorer" label="Open scorer" />
        </div>
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="mx-auto flex size-24 shrink-0 items-center justify-center rounded-full border-4 border-primary/20 bg-primary/5 text-primary sm:mx-0">
            <Target className="size-9" aria-hidden />
          </div>
          <div className="min-w-0 flex-1 space-y-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-content-muted uppercase">
                {latestCv ? "Active CV ready to scan" : "German ATS readiness"}
              </p>
              <p className="mt-1 truncate font-semibold text-content-primary">
                {latestCv
                  ? latestCv.title
                  : "Create your German Lebenslauf first"}
              </p>
              <p className="text-sm text-content-secondary">
                {latestJob
                  ? `Compare against ${latestJob.title} at ${latestJob.company}`
                  : "Paste any German or English job description to spot missing keywords."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link href="/ats-scorer">Score Against Job</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link href="/cover-letters">Draft DIN 5008 Anschreiben</Link>
              </Button>
            </div>
          </div>
        </div>
      </DashboardSurfaceCard>

      <DashboardSurfaceCard className="p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-content-primary">
            Job Tracker
          </h3>
          <SectionLink href="/jobs" label="View applications" />
        </div>
        <ul className="mt-4 space-y-4">
          {recentJobs.length === 0 ? (
            <li className="text-sm text-content-secondary">
              No applications yet. Add your first role in Job Tracker.
            </li>
          ) : (
            recentJobs.map((job) => {
              const statusStyle = JOB_STATUS_STYLES[job.status];
              return (
                <li
                  key={job.id}
                  className="flex items-start justify-between gap-3 border-b border-subtle pb-4 last:border-b-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-content-primary">
                      {job.title}
                    </p>
                    <p className="text-sm text-content-secondary">
                      {job.company}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn("shrink-0", statusStyle.className)}
                  >
                    {statusStyle.label}
                  </Badge>
                </li>
              );
            })
          )}
        </ul>
      </DashboardSurfaceCard>

      <DashboardSurfaceCard className="p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-content-primary">
            My Document
          </h3>
          <SectionLink href="/dashboard/documents" label="View all" />
        </div>
        <ul className="mt-4 space-y-4">
          {recentCvs.length === 0 ? (
            <li className="text-sm text-content-secondary">
              No resumes yet. Create one from the banner above.
            </li>
          ) : (
            recentCvs.map((cv) => {
              const statusStyle = CV_STATUS_STYLES[cv.status];
              return (
                <li key={cv.id}>
                  <Link
                    href={`/cv/${cv.id}/edit`}
                    className="flex items-start justify-between gap-3 border-b border-subtle pb-4 transition-colors last:border-b-0 last:pb-0 hover:text-primary"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-content-primary">
                        {cv.title}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn("shrink-0", statusStyle.className)}
                    >
                      {statusStyle.label}
                    </Badge>
                  </Link>
                </li>
              );
            })
          )}
        </ul>
      </DashboardSurfaceCard>

      <DashboardSurfaceCard className="p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="size-4 text-primary" aria-hidden />
            <h3 className="text-lg font-semibold text-content-primary">
              Germany Visa &amp; Relocation
            </h3>
          </div>
          <a
            href={EXPATDE_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            expatde.com
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
        <ul className="mt-4 divide-y divide-border-subtle">
          {EXPATDE_RELOCATION_TOOLS.map((tool) => (
            <li key={tool.title} className="py-2.5 first:pt-0 last:pb-0">
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-md py-0.5 transition-colors"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-content-primary group-hover:text-primary">
                    {tool.title}
                  </p>
                  <p className="truncate text-xs text-content-secondary">
                    {tool.description}
                  </p>
                </div>
                <ArrowUpRight
                  className="size-4 shrink-0 text-content-muted group-hover:text-primary"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </DashboardSurfaceCard>
    </div>
  );
}
