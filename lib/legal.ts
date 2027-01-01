// Adapted from opl.dev's privacy and terms pages, BitPlan Gateway's legal
// pages and support guidance, and Sigma Identity's privacy page (2026-12-30).
const operator = "[Operator name pending legal review]";
export const contactEmail = "info@opl.dev";
export const draftNotice = "Draft for legal review · Not in effect";
const operatorReview =
	"Confirm whether the operator is Open Protocol Labs, Inc. (Sigma Identity) or Open Protocol Labs (opl.dev and BitPlan Gateway). Set the effective date.";

// The site serves the same text to browsers and clients requesting Markdown.
export const legalPages = {
	"/privacy": {
		title: "Privacy Policy",
		intro: `${operator} operates bsvmcp.com and the hosted BSV MCP server. This policy covers what we receive when you visit the site, use the hosted tools or contact us.`,
		sections: [
			{
				title: "Reading the site",
				text: "You can read the documentation without an account. When you visit the home page, your browser requests the repository’s star count from GitHub.",
			},
			{
				title: "Signing in to the hosted server",
				text: "You sign in through Sigma Identity using OAuth. Your MCP client sends an access token to the hosted server. We verify the token and read your user ID, the client ID, the permissions granted and the token’s expiration time.",
			},
			{
				title: "What a tool call sends",
				text: "The hosted server receives the tool name and inputs from your client. Its tools are limited to public lookups and read-only utilities. For example, it may send a transaction ID to JungleBus, a Bitcoin address to a block explorer or search terms to the BMAP social indexer. Keep private keys, recovery phrases and passwords out of tool inputs.",
			},
			{
				title: "Running BSV MCP locally",
				text: "In stdio mode, your client runs the server on your computer without a Sigma sign-in. Local tools can still contact the services you configure. For example, new embedded wallets on the main network use wallet.1sat.app for storage by default.",
			},
			{
				title: "Logs and support requests",
				text: "The hosted server logs errors when handling MCP requests. If you email us, we use your email address and the information you send to respond.",
			},
			{
				title: "Your data",
				text: "You can ask to access, correct or delete your personal information. We cannot remove transactions or other records already published on the public Bitcoin SV blockchain.",
			},
		],
		contact: "Send privacy questions and data requests to",
		review: [
			operatorReview,
			"Confirm which cookies and logs the site and hosting provider use, including whether logs contain identifiers, tool inputs or results.",
			"Confirm retention and deletion practices for hosted requests, logs and support emails.",
		],
	},
	"/terms": {
		title: "Terms of Service",
		intro: `${operator} operates bsvmcp.com and the hosted BSV MCP server. Once these terms take effect, you agree to them by using either service. If you disagree, do not use the services.`,
		sections: [
			{
				title: "The hosted service",
				text: "You sign in through Sigma Identity using OAuth. The hosted server at https://bsvmcp.com/api/mcp offers public lookups and read-only utilities. It cannot connect a wallet, sign or broadcast transactions, or publish content. Results from external data providers can be wrong. You are responsible for how you use them.",
			},
			{
				title: "Local software",
				text: "You can also run BSV MCP on your computer using stdio without signing in to Sigma. Wallet features depend on your local setup. The MIT license governs the BSV MCP source code. If these terms conflict with an applicable open source license, that license takes precedence for the software it covers.",
			},
			{
				title: "Acceptable use",
				text: "Use the services only for lawful purposes. Do not harm others, seek unauthorized access, transmit malicious code or disrupt the services. We may suspend access for violations of these terms.",
			},
			{
				title: "Availability and warranties",
				text: "We provide the services as is and as available, without express or implied warranties. We may change, limit or discontinue the services.",
			},
			{
				title: "Liability",
				text: "To the extent permitted by law, we are not liable for indirect or consequential losses.",
			},
			{
				title: "Governing law",
				text: "The laws of the jurisdiction where we are incorporated govern these terms.",
			},
		],
		contact: "Send questions about these terms to",
		review: [
			operatorReview,
			"Confirm the warranty, liability and governing law provisions for the site and hosted server.",
		],
	},
	"/support": {
		title: "Support",
		intro:
			"Get help with the BSV MCP website, hosted server or local installation.",
		sections: [
			{
				title: "What to include",
				text: "Tell us whether you used the hosted server or ran BSV MCP locally. Include the tool or page, the time and time zone, what you expected and what happened. Remove sensitive details from any error message.",
			},
			{
				title: "What to leave out",
				text: "Never send private keys, recovery phrases, passwords, access tokens, payment proofs or private prompts.",
			},
		],
		contact: "For help, email",
		review: [],
	},
};
