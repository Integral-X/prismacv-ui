import type { Metadata } from "next";
import { Footer } from "@/components/common/Footer";
import { Pricing } from "@/components/pages/landing-page/Pricing";

export const metadata: Metadata = {
  title: "Pricing | ExpatDE Career",
  description:
    "Compare ExpatDE Career plans in EUR and choose the right package for your German job search.",
};

export default function PricingPage() {
  return (
    <>
      <Pricing />
      <Footer />
    </>
  );
}
