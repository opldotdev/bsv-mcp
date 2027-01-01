import type { Metadata } from "next";
import { LegalPage } from "@/components/docs/LegalPage";

export const metadata: Metadata = {
	title: "Terms of Service (draft)",
	description:
		"Proposed terms for using bsvmcp.com and the hosted BSV MCP server.",
	alternates: { canonical: "/terms" },
};

export default function TermsPage() {
	return <LegalPage path="/terms" />;
}
