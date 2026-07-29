import { redirect } from "next/navigation";

// Research has been merged into the Academic page.
export default function ResearchPage() {
  redirect("/academic");
}
