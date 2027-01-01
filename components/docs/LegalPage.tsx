import Link from "next/link";
import { contactEmail, draftNotice, legalPages } from "@/lib/legal";

export function LegalPage({ path }: { path: keyof typeof legalPages }) {
	const page = legalPages[path];
	return (
		<div className="mx-auto max-w-3xl px-6 pb-24">
			<header className="flex flex-wrap items-center justify-between gap-4 border-b py-5">
				<Link href="/" className="font-mono font-semibold">
					← BSV MCP
				</Link>
				<nav className="flex gap-5 text-sm text-primary">
					<Link href="/docs">Docs</Link>
					{path !== "/privacy" && <Link href="/privacy">Privacy</Link>}
					{path !== "/terms" && <Link href="/terms">Terms</Link>}
					{path !== "/support" && <Link href="/support">Support</Link>}
				</nav>
			</header>
			<main className="space-y-8 pt-10">
				<div>
					{page.review.length > 0 && (
						<p className="mb-3 font-mono text-sm text-primary">{draftNotice}</p>
					)}
					<h1 className="text-4xl font-bold tracking-tight">{page.title}</h1>
					<p className="mt-4 text-lg leading-8 text-muted-foreground">
						{page.intro}
					</p>
					<p className="mt-4 leading-7">
						{page.contact}{" "}
						<a
							className="text-primary underline"
							href={`mailto:${contactEmail}`}
						>
							{contactEmail}
						</a>
						.
					</p>
				</div>
				{page.sections.map(({ title, text }) => (
					<section key={title}>
						<h2 className="text-xl font-semibold">{title}</h2>
						<p className="mt-2 leading-7 text-foreground/85">{text}</p>
					</section>
				))}
				{page.review.length > 0 && (
					<aside className="rounded-lg border p-5">
						<h2 className="font-semibold text-primary">
							TODO for legal review
						</h2>
						<ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
							{page.review.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</aside>
				)}
			</main>
		</div>
	);
}
