import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/common/Footer";
import { getTemplates } from "@/modules/cv/data/queries";
import { HttpError } from "@/shared/http/http-error";
import { TemplatesGalleryClient } from "../templates/templates-gallery-client";

export const metadata: Metadata = {
  title: "German Lebenslauf & CV Templates | ExpatDE Career",
  description:
    "Browse German Lebenslauf and ATS-ready CV templates from ExpatDE Career.",
};

export const dynamic = "force-dynamic";

export default async function ResumeTemplatesPage() {
  try {
    const templates = await getTemplates();

    return (
      <>
        <TemplatesGalleryClient templates={templates} />
        <Footer />
      </>
    );
  } catch (error) {
    if (error instanceof HttpError && error.isNotFound) {
      notFound();
    }
    throw error;
  }
}
