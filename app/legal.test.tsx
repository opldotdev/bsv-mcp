import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { markdownPages } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";
import LandingPage from "./page";
import PrivacyPage from "./privacy/page";
import sitemap from "./sitemap";
import SupportPage from "./support/page";
import TermsPage from "./terms/page";

test("privacy, terms and support are discoverable in HTML and Markdown", () => {
	const urls = sitemap().map(({ url }) => url);
	const footer = renderToStaticMarkup(<LandingPage />).split("<footer")[1];
	for (const [path, Page] of [
		["/privacy", PrivacyPage],
		["/terms", TermsPage],
		["/support", SupportPage],
	] as const) {
		const html = renderToStaticMarkup(<Page />);
		const markdown = markdownPages[path]();
		expect(urls).toContain(SITE_URL + path);
		expect(html).toContain("mailto:info@opl.dev");
		expect(markdown).toContain("info@opl.dev");
		if (path !== "/support") {
			expect(footer).toContain(`href="${path}"`);
			expect(html).toContain('href="/support"');
			expect(html).toContain("Draft for legal review");
			expect(markdown).toContain("Draft for legal review");
		}
	}
});
