"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/common/Footer";
import { OnboardingStepper } from "@/components/pages/onboarding/OnboardingStepper";
import { WavyPattern } from "@/components/common/WavyPattern";
import { LinkedInImport } from "@/components/pages/onboarding/LinkedInImport";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { importLinkedInProfileAction } from "@/modules/cv/data/actions";

export function ImportLinkedInPageClient() {
  const router = useRouter();
  const [importedUrl, setImportedUrl] = React.useState<string | null>(null);
  const [importId, setImportId] = React.useState<string | null>(null);

  const handleImportFn = async (url: string): Promise<{ importId: string }> => {
    const result = await importLinkedInProfileAction(url);
    if (!result.ok) {
      throw new Error(result.message);
    }
    return result.data!;
  };

  const handleImport = (url: string, id?: string) => {
    setImportedUrl(url);
    setImportId(id ?? null);
  };

  const handleRemove = () => {
    setImportedUrl(null);
    setImportId(null);
  };

  const handleContinue = () => {
    if (importedUrl && importId) {
      router.push(
        `/onboarding/select-template?importId=${encodeURIComponent(importId)}`
      );
    }
  };

  const handleBack = () => {
    router.push("/onboarding");
  };

  const handleSkip = () => {
    router.push("/onboarding/select-template");
  };

  return (
    <>
      <main className="relative flex flex-1 flex-col py-8 md:py-12">
        <div className="mx-auto w-full max-w-4xl animate-fade-in px-4 sm:px-6 lg:px-8">
          {/* Stepper */}
          <div className="mb-6 md:mb-8">
            <OnboardingStepper currentStep={2} totalSteps={3} />
          </div>

          {/* Back Button */}
          <Button
            variant="ghost"
            onClick={handleBack}
            className="mb-6 -ml-2 text-content-secondary hover:text-content-primary"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          {/* Main Heading */}
          <div className="text-center mb-8 md:mb-12 px-4">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 text-content-primary">
              Import from LinkedIn
            </h1>
            <p className="text-base md:text-lg text-content-secondary max-w-2xl mx-auto">
              We&apos;ll import your profile information and automatically fill
              in your details
            </p>
          </div>

          {/* LinkedIn Import Component */}
          <div className="mb-8 px-4">
            <LinkedInImport
              onImport={handleImport}
              onRemove={handleRemove}
              importFn={handleImportFn}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <Button
              onClick={handleContinue}
              disabled={!importedUrl || !importId}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 rounded-md text-base font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
            >
              Continue
            </Button>

            <Button
              variant="ghost"
              onClick={handleSkip}
              className="text-content-secondary hover:text-content-primary w-full sm:w-auto"
            >
              Skip for now
            </Button>
          </div>

          {/* Help Text */}
          <p className="text-center text-sm text-content-muted mt-8 px-4">
            Your data is secure and will only be used to create your resume
          </p>
        </div>
      </main>

      {/* Wavy Pattern Footer */}
      <div className="mt-auto w-full">
        <WavyPattern height={200} />
      </div>

      <Footer />
    </>
  );
}
