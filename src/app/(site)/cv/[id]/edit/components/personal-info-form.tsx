"use client";

import type { ChangeEvent, ReactNode } from "react";
import { useRef, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Camera, Loader2, Trash2 } from "lucide-react";
import {
  personalInfoSchema,
  type PersonalInfoFormData,
} from "@/lib/validations/cv";
import type { PersonalInfo } from "@/modules/cv/data/mappers";
import { updatePersonalInfoAction } from "@/modules/cv/data/actions";
import { GrammarCheckInline } from "@/components/common/grammar-check-inline";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface PersonalInfoFormProps {
  cvId: string;
  initialData: PersonalInfo | null;
  onSaved: (data: PersonalInfo) => void;
}

/** Resize uploaded image in-browser to a compact 320x400 JPEG data URL (~25 KB). */
function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image format"));
      img.onload = () => {
        const targetW = 320;
        const targetH = 400;
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        // Center-crop to 4:5 Bewerbungsfoto ratio
        const srcRatio = img.width / img.height;
        const dstRatio = targetW / targetH;
        let sx = 0;
        let sy = 0;
        let sw = img.width;
        let sh = img.height;
        if (srcRatio > dstRatio) {
          sw = img.height * dstRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / dstRatio;
          sy = (img.height - sh) * 0.2; // Keep headroom at top of portrait
        }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function PersonalInfoForm({
  cvId,
  initialData,
  onSaved,
}: PersonalInfoFormProps) {
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PersonalInfoFormData>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      fullName: initialData?.fullName ?? "",
      email: initialData?.email ?? "",
      phone: initialData?.phone ?? "",
      location: initialData?.location ?? "",
      website: initialData?.website ?? "",
      linkedinUrl: initialData?.linkedinUrl ?? "",
      summary: initialData?.summary ?? "",
      avatarUrl: initialData?.avatarUrl ?? "",
    },
  });

  const avatarUrl = watch("avatarUrl");

  async function handlePhotoUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Please select an image under 8 MB.");
      return;
    }
    try {
      const compressed = await resizeImageToDataUrl(file);
      setValue("avatarUrl", compressed, { shouldDirty: true });
      toast.success("Photo ready — click Save to update your CV.");
    } catch {
      toast.error("Could not process image. Try a JPG or PNG file.");
    }
  }

  function onSubmit(data: PersonalInfoFormData) {
    startTransition(async () => {
      const result = await updatePersonalInfoAction(cvId, data);
      if (result.ok) {
        toast.success(result.message ?? "Personal info saved.");
        if (result.data) {
          onSaved(result.data);
        }
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* German Bewerbungsfoto / Headshot Uploader */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border-subtle bg-surface-page p-3.5">
        <div className="flex items-center gap-3.5">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="CV portrait preview"
              className="h-16 w-13 rounded object-cover object-top border border-border-subtle shadow-2xs"
            />
          ) : (
            <div className="flex h-16 w-13 items-center justify-center rounded border border-dashed border-border-strong bg-surface-card text-content-tertiary">
              <Camera className="size-5" />
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-content-primary">
              Profile Photo (Bewerbungsfoto)
            </p>
            <p className="text-xs text-content-secondary">
              Displayed automatically on German Lebenslauf &amp; portrait
              templates.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              void handlePhotoUpload(e);
            }}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Camera className="size-3.5" />
            {avatarUrl ? "Change Photo" : "Upload Photo"}
          </Button>
          {avatarUrl ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setValue("avatarUrl", "", { shouldDirty: true })}
              aria-label="Remove photo"
            >
              <Trash2 className="size-3.5 text-destructive" />
            </Button>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FieldWrapper label="Full Name" error={errors.fullName?.message}>
          <Input {...register("fullName")} placeholder="Lukas Weber" />
        </FieldWrapper>

        <FieldWrapper label="Email" error={errors.email?.message}>
          <Input
            type="email"
            {...register("email")}
            placeholder="lukas.weber@posteo.de"
          />
        </FieldWrapper>

        <FieldWrapper label="Phone" error={errors.phone?.message}>
          <Input {...register("phone")} placeholder="+49 170 482 9103" />
        </FieldWrapper>

        <FieldWrapper label="Location" error={errors.location?.message}>
          <Input {...register("location")} placeholder="Berlin, Germany" />
        </FieldWrapper>

        <FieldWrapper label="Website / GitHub" error={errors.website?.message}>
          <Input
            {...register("website")}
            placeholder="https://github.com/username"
          />
        </FieldWrapper>

        <FieldWrapper label="LinkedIn URL" error={errors.linkedinUrl?.message}>
          <Input
            {...register("linkedinUrl")}
            placeholder="https://linkedin.com/in/username"
          />
        </FieldWrapper>
      </div>

      <FieldWrapper
        label="Summary (Kurzprofil)"
        error={errors.summary?.message}
      >
        <Textarea
          {...register("summary")}
          placeholder="Concise 2–3 sentence summary of your role, years of experience, core stack, and German/English fluency..."
          rows={4}
        />
        <GrammarCheckInline
          getText={() => getValues("summary") ?? ""}
          context="summary"
          emptyMessage="Write a few sentences in your summary first."
        />
      </FieldWrapper>

      <div className="flex justify-end">
        <Button type="submit" size="sm" disabled={isPending}>
          {isPending && <Loader2 className="size-4 animate-spin" />}
          Save
        </Button>
      </div>
    </form>
  );
}

function FieldWrapper({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-content-primary">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
