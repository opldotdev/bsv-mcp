import type { Metadata } from "next";
import { LegalPage } from "@/components/docs/LegalPage";

export const metadata: Metadata = {
	title: "Privacy Policy (draft)",
	description:
		"How BSV MCP handles site visits, Sigma Identity sign-in, hosted tool calls and privacy requests.",
	alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
	return <LegalPage path="/privacy" />;
}
