import type { Metadata } from "next";
import { LegalPage } from "@/components/docs/LegalPage";

export const metadata: Metadata = {
	title: "Support (draft)",
	description:
		"How to contact BSV MCP support and what to include in a report.",
	alternates: { canonical: "/support" },
};

export default function SupportPage() {
	return <LegalPage path="/support" />;
}
