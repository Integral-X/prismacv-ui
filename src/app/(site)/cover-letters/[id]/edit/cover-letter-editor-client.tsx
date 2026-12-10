"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Copy,
  Eye,
  FilePenLine,
  Loader2,
  Printer,
  Save,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { GrammarCheckInline } from "@/components/common/grammar-check-inline";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import type { CoverLetter } from "@/modules/cover-letters/data/mappers";
import {
  updateCoverLetterAction,
  generateCoverLetterAction,
} from "@/modules/cover-letters/data/actions";
import { cn } from "@/lib/utils";

type CoverLetterTemplateId =
  | "classic_professional"
  | "impact_story"
  | "concise_modern"
  | "german_anschreiben";

const COVER_LETTER_TEMPLATES: Array<{
  id: CoverLetterTemplateId;
  title: string;
  description: string;
}> = [
  {
    id: "classic_professional",
    title: "Classic Professional",
    description: "Formal structure with clear intro, body, and close.",
  },
  {
    id: "impact_story",
    title: "Impact Story",
    description: "Leads with outcomes and measurable achievements.",
  },
  {
    id: "concise_modern",
    title: "Concise Modern",
    description: "Short, direct paragraphs focused on fit and value.",
  },
  {
    id: "german_anschreiben",
    title: "German Anschreiben (DIN 5008)",
    description:
      "DIN 5008 structure with subject line, start date, and salary expectation.",
  },
];

interface CvOption {
  id: string;
  title: string;
}

interface CoverLetterEditorClientProps {
  coverLetter: CoverLetter;
  cvOptions: CvOption[];
}

export function CoverLetterEditorClient({
  coverLetter: initial,
  cvOptions,
}: CoverLetterEditorClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const initialCvId =
    initial.cvId && cvOptions.some((cv) => cv.id === initial.cvId)
      ? initial.cvId
      : (cvOptions[0]?.id ?? "");

  const [title, setTitle] = useState(initial.title);
  const [content, setContent] = useState(initial.content);
  const [cvId, setCvId] = useState(initialCvId);
  const [jobTitle, setJobTitle] = useState(initial.jobTitle ?? "");
  const [company, setCompany] = useState(initial.company ?? "");
  const [tone, setTone] = useState(initial.tone);
  const [template, setTemplate] =
    useState<CoverLetterTemplateId>("german_anschreiben");
  const [jobDescription, setJobDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamOutput, setStreamOutput] = useState(false);
  const [viewMode, setViewMode] = useState<"edit" | "preview">("edit");
  const streamAbortRef = useRef(false);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const todayGerman = new Date().toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  async function handleCopy() {
    if (!content.trim()) {
      toast.error("Nothing to copy yet");
      return;
    }
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Copied Anschreiben to clipboard");
    } catch {
      toast.error("Could not copy to clipboard");
    }
  }

  function handlePrint() {
    setViewMode("preview");
    setTimeout(() => {
      window.print();
    }, 100);
  }

  useEffect(() => {
    return () => {
      streamAbortRef.current = true;
    };
  }, []);

  async function streamGeneratedContent(nextContent: string): Promise<void> {
    streamAbortRef.current = false;
    const chunkSize = 80;
    setContent("");

    for (let index = 0; index < nextContent.length; index += chunkSize) {
      if (streamAbortRef.current) return;
      const nextSlice = nextContent.slice(0, index + chunkSize);
      setContent(nextSlice);
      await new Promise((resolve) => {
        setTimeout(resolve, 24);
      });
    }
  }

  function handleSave() {
    startTransition(async () => {
      const result = await updateCoverLetterAction(initial.id, {
        title,
        cvId: cvId || undefined,
        content,
        jobTitle: jobTitle || undefined,
        company: company || undefined,
        tone,
      });

      if (result.ok) {
        toast.success("Cover letter saved");
      } else {
        toast.error(result.message);
      }
    });
  }

  function handleGenerate() {
    if (!cvId) {
      toast.error("Select a CV first to generate content");
      return;
    }

    setIsGenerating(true);
    startTransition(async () => {
      const result = await generateCoverLetterAction({
        cvId,
        jobTitle: jobTitle || undefined,
        company: company || undefined,
        jobDescription: jobDescription || undefined,
        tone,
        template,
      });

      setIsGenerating(false);

      if (result.ok && result.data) {
        if (streamOutput) {
          await streamGeneratedContent(result.data.content);
        } else {
          setContent(result.data.content);
        }
        toast.success("Cover letter generated");
      } else if (!result.ok) {
        toast.error(result.message);
      }
    });
  }

  return (
    <div className="min-h-screen bg-surface-primary">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border-subtle bg-surface-card px-4 py-3 print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Link href="/cover-letters">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Back to cover letters"
              >
                <ArrowLeft className="size-4" />
              </Button>
            </Link>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-label="Cover letter title"
              className="h-8 w-56 border-none bg-transparent text-lg font-semibold focus-visible:ring-1 sm:w-64"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              disabled={!content.trim()}
            >
              <Copy className="size-4" />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrint}
              disabled={!content.trim()}
            >
              <Printer className="size-4" />
              Print / PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleGenerate}
              disabled={isPending || isGenerating || !cvId}
            >
              {isGenerating ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Sparkles className="size-4" />
              )}
              Generate
            </Button>
            <Button size="sm" onClick={handleSave} disabled={isPending}>
              <Save className="size-4" />
              Save
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 py-6 print:max-w-none print:p-0">
        <div className="grid gap-6 lg:grid-cols-3 print:block">
          {/* Left: editor & DIN 5008 preview */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between print:hidden">
              <div className="inline-flex rounded-lg border border-border-subtle bg-surface-card p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("edit")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    viewMode === "edit"
                      ? "bg-primary text-content-inverse"
                      : "text-content-secondary hover:text-content-primary"
                  )}
                >
                  <FilePenLine className="size-3.5" />
                  Editor
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("preview")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    viewMode === "preview"
                      ? "bg-primary text-content-inverse"
                      : "text-content-secondary hover:text-content-primary"
                  )}
                >
                  <Eye className="size-3.5" />
                  DIN 5008 A4 Preview
                </button>
              </div>
              <span className="text-xs text-content-tertiary">
                {wordCount} words
              </span>
            </div>

            {viewMode === "edit" ? (
              <div>
                <Label htmlFor="content" className="sr-only">
                  Cover Letter Content
                </Label>
                <Textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your German Anschreiben or cover letter here, or click Generate to draft one from your CV..."
                  className="min-h-[440px] resize-y font-mono text-sm leading-relaxed"
                />
                <GrammarCheckInline
                  getText={() => content}
                  context="cover_letter"
                  minLen={20}
                  emptyMessage="Write at least a short paragraph before checking grammar."
                />
              </div>
            ) : (
              <article className="mx-auto min-h-[260mm] rounded-lg border border-border-subtle bg-white p-10 text-content-primary shadow-sm print:min-h-0 print:rounded-none print:border-none print:p-8 print:shadow-none">
                <div className="mb-8 flex items-start justify-between border-b border-border-subtle pb-4 text-xs text-content-secondary">
                  <div>
                    <p className="font-semibold text-content-primary">
                      {company || "Recipient Company"}
                    </p>
                    <p>Hiring Team / Human Resources</p>
                  </div>
                  <p className="font-medium text-content-primary">
                    {todayGerman}
                  </p>
                </div>

                {jobTitle && (
                  <p className="mb-6 text-sm font-bold text-content-primary">
                    Application: {jobTitle}
                    {company ? ` — ${company}` : ""}
                  </p>
                )}

                <div className="space-y-4 whitespace-pre-wrap text-sm leading-7 text-content-primary">
                  {content.trim() ||
                    "Your DIN 5008 Anschreiben preview will appear here once you write or generate content."}
                </div>
              </article>
            )}
          </div>

          {/* Right: settings */}
          <div className="space-y-4 print:hidden">
            <div className="rounded-lg border border-border-subtle bg-surface-card p-4">
              <h3 className="mb-3 text-sm font-medium text-content-primary">
                Details
              </h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="cvSelect">Linked CV</Label>
                  {cvOptions.length > 0 ? (
                    <Select value={cvId} onValueChange={setCvId}>
                      <SelectTrigger id="cvSelect" className="mt-1 w-full">
                        <SelectValue placeholder="Select a CV" />
                      </SelectTrigger>
                      <SelectContent>
                        {cvOptions.map((cv) => (
                          <SelectItem key={cv.id} value={cv.id}>
                            {cv.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="mt-1 text-xs text-content-tertiary">
                      No CV found yet. Create one from your dashboard first.
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="jobTitle">Job Title</Label>
                  <Input
                    id="jobTitle"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Frontend Engineer"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Google"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="tone">Tone</Label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger id="tone" className="mt-1 w-full">
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="enthusiastic">Enthusiastic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {cvId && (
              <div className="rounded-lg border border-border-subtle bg-surface-card p-4">
                <h3 className="mb-3 text-sm font-medium text-content-primary">
                  AI Generation
                </h3>
                <div className="space-y-2">
                  <Label>Template style</Label>
                  <div className="grid gap-2">
                    {COVER_LETTER_TEMPLATES.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTemplate(option.id)}
                        className={cn(
                          "rounded-md border p-2 text-left transition-colors",
                          template === option.id
                            ? "border-brand-primary bg-brand-primary/5"
                            : "border-border-subtle hover:bg-surface-primary"
                        )}
                      >
                        <p className="text-xs font-medium text-content-primary">
                          {option.title}
                        </p>
                        <p className="text-xs text-content-secondary">
                          {option.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label htmlFor="jobDescription">
                    Job Description (optional)
                  </Label>
                  <Textarea
                    id="jobDescription"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the job description to tailor the letter..."
                    className="mt-1 min-h-[120px] text-sm"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-md border border-border-subtle px-3 py-2">
                  <div>
                    <p className="text-xs font-medium text-content-primary">
                      Progressive output
                    </p>
                    <p className="text-xs text-content-secondary">
                      Optionally reveal generated text in chunks.
                    </p>
                  </div>
                  <Checkbox
                    checked={streamOutput}
                    onCheckedChange={(checked) => {
                      setStreamOutput(checked === true);
                    }}
                    aria-label="Toggle progressive output"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGenerate}
                  disabled={isPending || isGenerating}
                  className="mt-3 w-full"
                >
                  {isGenerating ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Sparkles className="size-4" />
                  )}
                  Generate from CV
                </Button>
              </div>
            )}

            {!cvId && (
              <div className="rounded-lg border border-dashed border-border-subtle p-4 text-center">
                <p className="text-xs text-content-tertiary">
                  Select a linked CV above to enable AI generation.
                </p>
                <Button
                  variant="link"
                  size="sm"
                  className="mt-1"
                  onClick={() => router.push("/dashboard")}
                >
                  Go to Dashboard
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
