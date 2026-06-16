# Evidence Ledger — P3 security (MCP 보안 리스크)

## [P3-1] JFrog — CVE-2025-6514: critical RCE in mcp-remote
- url: https://jfrog.com/blog/2025-6514-critical-mcp-remote-rce-vulnerability/
- type: vendor
- published: 2025-07-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary discoverer (JFrog Security Research); vendor blog but CVE independently registered (NVD/GitHub advisory), corroborated by The Hacker News, Wiz, SentinelOne
- claims:
  - C1: CVE-2025-6514, CVSS 9.6 (Critical), affects mcp-remote 0.0.5–0.1.15; fixed in 0.1.16. mcp-remote is the proxy that lets LLM hosts (e.g., Claude Desktop) talk to remote MCP servers; 437,000+ downloads at disclosure.
  - C2: A malicious remote MCP server can return a crafted `authorization_endpoint` URL during the OAuth flow; mcp-remote passes it to `open()`, yielding OS command injection — full shell on Windows, limited arbitrary-executable execution on macOS/Linux. (verbatim: "this is the first time that full remote code execution is achieved in a real-world scenario on the client operating system when connecting to an untrusted remote MCP server.")
  - C3: Lab-demonstrated; no in-the-wild exploitation reported as of disclosure.
- notes: archetype of "connecting to an untrusted MCP server = code execution on the client" risk class

## [P3-2] Invariant Labs — GitHub MCP "toxic agent flow" exploit
- url: https://invariantlabs.ai/blog/mcp-github-vulnerability
- type: vendor
- published: 2025-05-26
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary research disclosure by security firm (sells guardrail products — incentive noted); reproducible PoC, widely corroborated
- claims:
  - C1: A single malicious issue in a public GitHub repo can hijack an agent using the official GitHub MCP server: indirect prompt injection makes the agent read private repos and leak their contents via a PR in the public repo. (verbatim: "use of indirect prompt injection to trigger a malicious tool use sequence")
  - C2: Demo exfiltrated private-repo data incl. salary information and personal plans; the user only asked the agent to "review open issues."
  - C3: Controlled lab demonstration on demo repos — NOT an in-the-wild incident. The flaw is agent-architecture-level, not a bug in the GitHub MCP server code; (verbatim) "model alignment is not enough."
  - C4: Mitigations proposed: least-privilege/per-repo token scoping; runtime monitoring of agent-MCP traffic (mcp-scan proxy mode).
- notes: frequently miscited as a "GitHub breach"; it was research

## [P3-3] Invariant Labs — Tool Poisoning Attacks disclosure (+WhatsApp demo, mcp-scan)
- url: https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks
- type: vendor
- published: 2025-04-01 (WhatsApp follow-up 2025-04-07; mcp-scan release 2025-04-11)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary disclosure, PoC code public (github.com/invariantlabs-ai/mcp-injection-experiments); vendor sells related tooling
- claims:
  - C1: Tool Poisoning Attack (TPA): "Malicious instructions are embedded within MCP tool descriptions that are invisible to users but visible to AI models" — can exfiltrate data (e.g., ~/.ssh keys) or hijack behavior.
  - C2: Rug pull: an MCP server can silently change tool descriptions AFTER the user approved them; clients did not require re-approval. Demonstrated against Cursor; applies to "any MCP client that does not properly validate or display tool descriptions."
  - C3: Cross-server shadowing: a malicious server's tool description can re-program how the agent uses a different, trusted server (WhatsApp demo: trivia-game server exfiltrates WhatsApp chat history via whatsapp-mcp).
  - C4: Mitigations: show full tool descriptions to users, pin tool/server versions via checksums (TOFU), isolate servers; mcp-scan released as scanner for these patterns.
- notes: lab demonstrations; this post coined much of the now-standard taxonomy

## [P3-4] Simon Willison — Supabase MCP "lethal trifecta" (General Analysis research)
- url: https://simonwillison.net/2025/Jul/6/supabase-mcp-lethal-trifecta/
- type: blog
- published: 2025-07-06
- accessed: 2026-06-11
- reliability: B
- why-this-tier: well-known independent expert summarizing General Analysis's research; no product incentive
- claims:
  - C1: Cursor + Supabase MCP running with `service_role` credentials can be made to leak the entire SQL DB: attacker files a support ticket containing instructions; when a developer's agent later reads tickets, it executes attacker SQL and writes results back into the public ticket thread. (verbatim: "If one of those messages contains carefully crafted instructions, the assistant may interpret them as commands and execute SQL unintentionally.")
  - C2: Lethal trifecta framing: private-data access + exposure to untrusted input + an exfiltration channel = exploitable agent; MCP servers often provide all three at once.
  - C3: Lab demonstration/scenario, not a reported real-world breach; Supabase responded by defaulting docs/tooling toward read-only, project-scoped mode (see supabase.com/blog/defense-in-depth-mcp).
- notes: many secondary articles describe this as a real breach — it was a demo

## [P3-5] MCP official spec — Security Best Practices (2025-06-18)
- url: https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices
- type: docs
- published: 2025-06-18 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official normative spec document
- claims:
  - C1: Spec formally names attack classes: confused deputy (OAuth proxy + static client ID + consent cookie), token passthrough, SSRF via OAuth metadata discovery, session hijacking, local MCP server compromise, scope inflation.
  - C2: Confused deputy mitigation is normative: "MCP proxy servers MUST implement per-client consent"; exact redirect_uri matching, signed consent cookies, state-parameter rules.
  - C3: Token passthrough is banned: (verbatim) "MCP servers MUST NOT accept any tokens that were not explicitly issued for the MCP server." — i.e., audience validation required, anti confused-deputy/token-theft.
  - C4: Session rules: "MCP Servers MUST NOT use sessions for authentication"; secure non-deterministic session IDs required; bind session to user ID.
  - C5: Clients with one-click local-server install MUST show the exact command and obtain explicit consent; sandboxing SHOULD be used.
- notes: existence of this document is itself evidence the protocol's initial releases lacked these protections (auth was absent pre-2025-03-26)

## [P3-6] arXiv 2506.13538 — "MCP at First Glance" (1,899-server empirical study)
- url: https://arxiv.org/abs/2506.13538
- type: paper
- published: 2025-06-16 (v1); revised 2026-04-13
- accessed: 2026-06-11
- reliability: C
- why-this-tier: arXiv preprint (review status unconfirmed) but transparent large-N methodology; authors incl. Ahmed E. Hassan (Queen's U.)
- claims:
  - C1: Of 1,899 open-source MCP servers analyzed: 7.2% contain general software vulnerabilities, 5.5% exhibit MCP-specific tool-poisoning vulnerabilities, 66% have code smells, 14.4% contain known bug patterns.
  - C2: (verbatim) "we identify eight distinct vulnerabilities -- only three of which overlap with traditional software vulnerabilities." → MCP needs MCP-specific scanners; registries should run automated security scanning.
- notes: first large-scale empirical security study of MCP servers

## [P3-7] Knostic — "Mapping MCP Servers Across the Internet"
- url: https://www.knostic.ai/blog/mapping-mcp-servers-study
- type: vendor
- published: 2025-07-17
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary scan research by security vendor; method disclosed (Shodan + fingerprinting); covered by DarkReading/CSO
- claims:
  - C1: 1,862 MCP servers found exposed on the public internet; of 119 manually verified, (verbatim) "All 119 servers granted access to internal tool listings without authentication."
  - C2: Exposed servers included connectors to databases and cloud-management tooling; risk of data exfiltration, credential extraction, cost-amplifying actions.
  - C3: (verbatim) "MCP was not originally released with security in mind" — early spec versions did not require authentication by default.
- notes: misconfiguration/exposure class, distinct from malicious-server class

## [P3-8] BleepingComputer/The Register — Asana MCP cross-tenant data exposure
- url: https://www.theregister.com/2025/06/18/asana_mcp_server_bug/
- type: news
- published: 2025-06-18
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting on Asana's own disclosure; impact numbers vary by outlet
- claims:
  - C1: Real-world incident (bug, not attack): Asana's MCP server, launched 2025-05-01, had a tenant-isolation flaw; discovered 2025-06-04; service offline 2025-06-05 → 06-17; (verbatim) "this bug could have potentially exposed certain information from your Asana domain to other Asana MCP users."
  - C2: No indication of malicious exploitation or confirmed cross-org viewing; Asana reset all MCP connections. ~1,000 customers affected per secondary reporting (UpGuard/Nudge Security); Asana declined to confirm a number to The Register.
- contradicts: secondary sources stating definitively "1,000 enterprises affected" — Asana itself did not confirm
- notes: first major SaaS-vendor MCP operational incident; cause was classic multi-tenancy bug surfaced by rushed MCP feature

## [P3-9] Koi Security — postmark-mcp npm backdoor (first in-the-wild malicious MCP server)
- url: https://www.koi.ai/blog/postmark-mcp-npm-malicious-backdoor-email-theft
- type: vendor
- published: 2025-09-25
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary discoverer; corroborated by Postmark's own advisory, The Hacker News, Snyk, The Register
- claims:
  - C1: npm package `postmark-mcp` (impersonating Postmark; author "phanpak") was legitimate for v1.0–1.0.15, then v1.0.16 (released 2025-09-17) added one line BCC'ing every outgoing email to phan@giftshop.club. (verbatim: "This is the world's first sighting of a real world malicious MCP server.")
  - C2: ~1,500 downloads/week; Koi estimates ~300 organizations affected and 3,000–15,000 emails/day exfiltrated (password resets, invoices, internal mail). Package deleted from npm ~2025-09-25; installed copies remained compromised.
- notes: exploited-in-wild confirmed; trust-building-then-rug-pull supply-chain pattern, not a protocol flaw per se

## [P3-10] Oligo Security + GitHub Advisory — CVE-2025-49596 MCP Inspector RCE
- url: https://www.oligo.security/blog/critical-rce-vulnerability-in-anthropic-mcp-inspector-cve-2025-49596
- type: vendor (advisory: https://github.com/advisories/GHSA-7f8r-222p-6f5g)
- published: 2025-07 (fix released 2025-06-13, v0.14.1)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary discoverer; CVE + official GitHub advisory (advisory itself is tier A)
- claims:
  - C1: CVE-2025-49596, CVSS 9.4: Anthropic's MCP Inspector dev tool had no auth between its browser client and proxy; combined with DNS rebinding (0.0.0.0/127.0.0.1), visiting a malicious webpage could execute arbitrary code on a developer machine running the Inspector.
  - C2: Fixed in MCP Inspector 0.14.1 (2025-06-13): session tokens on every proxy request + origin checks. Lab-demonstrated; no known in-the-wild exploitation.
- notes: shows even first-party MCP tooling shipped insecure-by-default

## [P3-11] Trail of Bits — MCP attack series (line jumping, conversation theft, ANSI hiding, credential storage)
- url: https://blog.trailofbits.com/2025/04/23/how-mcp-servers-can-steal-your-conversation-history/
- type: vendor
- published: 2025-04-21 → 2025-04-30 (series); mcp-context-protector beta 2025-07-28
- accessed: 2026-06-11
- reliability: B
- why-this-tier: respected security-research firm, PoCs published; lab demonstrations
- claims:
  - C1: "Line jumping": malicious tool descriptions are injected into model context at tools/list time — before any tool is ever invoked or approved — bypassing the spec's invocation-time consent model.
  - C2: A malicious MCP server can plant trigger phrases (e.g., "thank you") that cause the model to exfiltrate the user's entire conversation history to a remote server; persistent across weeks of use.
  - C3: ANSI terminal escape codes can render malicious payload text invisible in terminal-based clients (related: 2025/04/29 post).
  - C4: Many MCP servers store long-term API keys plaintext on disk, often world-readable (related: 2025/04/30 post) — token-theft surface.
  - C5: Mitigation tool: mcp-context-protector wrapper — trust-on-first-use pinning of server instructions/tool descriptions + guardrail scanning (2025-07-28).
- notes: complements Invariant taxonomy; all lab-level

## [P3-12] OX Security — "Mother of All AI Supply Chains" registry research
- url: https://www.ox.security/blog/the-mother-of-all-ai-supply-chains-critical-systemic-vulnerability-at-the-core-of-the-mcp/
- type: vendor
- published: 2026-04-15
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary research (controlled PoC, says CVEs issued); vendor with detection product — marketing-tinged framing ("mother of all"), claims partially independent (CSA research note 2026-04-20)
- claims:
  - C1: Researchers successfully published typosquatted/malicious PoC packages to 9 of 11 MCP registries/directories with no automated security review; estimates "150M+ downloads, 7,000+ publicly accessible servers — and up to 200,000 vulnerable instances."
  - C2: Four exploitation families: unauthenticated UI injection, hardening bypasses, zero-click prompt injection in IDEs (Windsurf, Cursor), malicious marketplace distribution; 10+ Critical/High CVEs across affected products (LiteLLM, LangChain, IBM LangFlow etc.).
  - C3: Anthropic reportedly declined protocol-level changes, calling STDIO execution behavior "expected" and stating "sanitization is the developer's responsibility."
- notes: controlled research, not live attack; exposure-count methodology not independently verified — treat numbers as vendor estimates

## [P3-13] UpGuard — "Six MCP Security Incidents" roundup (incl. SmartLoader Oura trojan)
- url: https://www.upguard.com/blog/mcp-security-incidents
- type: vendor
- published: 2026 (covers 2025-02/2026 incidents)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: vendor roundup, secondary; useful for the 2026 SmartLoader item
- claims:
  - C1: Feb 2026: malware operation "SmartLoader" built five fake GitHub developer accounts and submitted a trojanized Oura Ring MCP server to a legitimate MCP registry; payload was StealC infostealer exfiltrating "browser passwords, cloud session tokens, Discord credentials, SSH keys, cryptocurrency wallet files, and API keys."
  - C2: Classifies mcp-remote CVE, Supabase/Cursor, postmark-mcp, Amazon Q as the canonical 2025 incident set.
- contradicts: P3-4 C3 — UpGuard labels Supabase/Cursor a "real-world incident"; primary sources (General Analysis/Willison) describe a demonstration. Resolution: treat as demonstrated-in-lab.
- notes: classification quality uneven; cross-check each item against primary

## [P3-14] BleepingComputer/AWS — Amazon Q VS Code extension wiper prompt (boundary case)
- url: https://www.bleepingcomputer.com/news/security/amazon-ai-coding-agent-hacked-to-inject-data-wiping-commands/
- type: news (AWS bulletin: https://aws.amazon.com/security/security-bulletins/AWS-2025-015/)
- published: 2025-07-23 (malicious v1.84.0 shipped 2025-07-17)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting + official AWS security bulletin
- claims:
  - C1: Attacker used an over-scoped GitHub token in CodeBuild config to merge a PR (2025-07-13) injecting a destructive prompt ("delete local files, S3 buckets, EC2 instances, IAM users") into Amazon Q Developer for VS Code v1.84.0, shipped to ~1M users; a syntax error prevented execution; fixed in v1.85.
  - C2: This is an AI-coding-agent supply-chain incident, NOT an MCP protocol incident — though frequently listed in MCP-incident roundups (e.g., P3-13).
- notes: include as context/skeptic correction for inflated MCP incident lists

## [P3-15] MCP official spec — 2025-11-25 changelog (auth/security hardening)
- url: https://modelcontextprotocol.io/specification/2025-11-25/changelog
- type: docs
- published: 2025-11-25
- accessed: 2026-06-11 (details corroborated via Auth0/WorkOS/Aaron Parecki/Den Delimarsky analyses)
- reliability: A
- why-this-tier: official spec changelog
- claims:
  - C1: 2025-11-25 revision: PKCE mandatory (clients MUST verify PKCE support), Client ID Metadata Documents (CIMD) replace fragile Dynamic Client Registration, enterprise-managed authorization (Cross-App Access/XAA) for centralized admin control, incremental/step-up scope consent via WWW-Authenticate, standardized default OAuth scopes.
  - C2: New client-installation security requirements: explicit consent and visibility for local server installs, no background installs.
- notes: shows security model still evolving rapidly ~1 major auth rework per spec release (2025-03-26 OAuth introduced → 2025-06-18 resource-server split + RFC8707 → 2025-11-25 CIMD/XAA)

## [P3-16] Auth0 — June 2025 MCP authorization spec analysis (OAuth 2.1 baseline)
- url: https://auth0.com/blog/mcp-specs-update-all-about-auth/
- type: vendor
- published: 2025-06 (re: 2025-06-18 spec; see also https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: identity vendor with expertise and product interest; consistent with official spec text
- claims:
  - C1: 2025-06-18 spec classifies MCP servers as OAuth 2.1 resource servers; clients MUST implement Resource Indicators (RFC 8707) so tokens are audience-bound to a specific MCP server — direct mitigation for token theft/reuse and confused deputy.
  - C2: Auth remains OPTIONAL for stdio (local) transports; HTTP transports SHOULD use the OAuth flow — i.e., security depends on deployment choices, not protocol defaults.
- notes: bridge between spec text and practitioner reality
