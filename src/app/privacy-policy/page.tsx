import type { Metadata } from "next";
import { policy } from "@/content/policy";
import { site } from "@/content/site";
import { PolicyPage } from "@/design/policy";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return <PolicyPage site={site} policy={policy} />;
}
