import { AtsScorerPageClient } from "./ats-scorer-page-client";

export const metadata = {
  title: "ATS Match Scorer | ExpatDE Career",
  description:
    "Score how well your resume text matches a job description before you apply.",
};

export default function AtsScorerPage() {
  return <AtsScorerPageClient />;
}
