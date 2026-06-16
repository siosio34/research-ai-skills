# Evidence Ledger — P1 standardization (MCP 표준화·거버넌스)

## [P1-1] MCP Specification Changelog — 2025-03-26 revision
- url: https://modelcontextprotocol.io/specification/2025-03-26/changelog
- type: docs
- published: 2025-03-26 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official protocol specification, primary standards document
- claims:
  - C1: 2025-03-26 revision added "a comprehensive authorization framework based on OAuth 2.1" (PR #133).
  - C2: "Replaced the previous HTTP+SSE transport with a more flexible Streamable HTTP transport" (PR #206).
  - C3: Added JSON-RPC batching (PR #228) and "comprehensive tool annotations for better describing tool behavior, like whether it is read-only or destructive" (PR #185).
  - C4: Other schema changes: audio content type, `message` field on ProgressNotification, `completions` capability.
- notes: previous revision was 2024-11-05 (the launch version)

## [P1-2] MCP Specification Changelog — 2025-06-18 revision
- url: https://modelcontextprotocol.io/specification/2025-06-18/changelog
- type: docs
- published: 2025-06-18 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official protocol specification, primary standards document
- claims:
  - C1: "Remove support for JSON-RPC batching" (PR #416) — a breaking reversal of a feature added only one revision earlier (2025-03-26).
  - C2: Added structured tool output (PR #371) and elicitation: "enabling servers to request additional information from users during interactions" (PR #382).
  - C3: "Classify MCP servers as OAuth Resource Servers, adding protected resource metadata to discover the corresponding Authorization server" (PR #338).
  - C4: "Require MCP clients to implement Resource Indicators as described in RFC 8707 to prevent malicious servers from obtaining access tokens" (PR #734).
  - C5: Added security best practices page; resource links in tool results; mandatory `MCP-Protocol-Version` header on HTTP.
- notes: the batching add-then-remove (P1-1 C3 vs C1 here) is a concrete spec-churn datapoint

## [P1-3] MCP Specification Changelog — 2025-11-25 revision
- url: https://modelcontextprotocol.io/specification/2025-11-25/changelog
- type: docs
- published: 2025-11-25 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official protocol specification; labeled "latest" stable version on modelcontextprotocol.io as of access date
- claims:
  - C1: 2025-11-25 is the newest published stable spec revision as of 2026-06-11 (the site's /specification/latest resolves here).
  - C2: Major changes vs 2025-06-18: OpenID Connect Discovery 1.0 support for authorization server discovery (PR #797); icons metadata (SEP-973); incremental scope consent via WWW-Authenticate (SEP-835); URL-mode elicitation (SEP-1036); tool calling in sampling (SEP-1577); OAuth Client ID Metadata Documents as recommended client registration (SEP-991).
  - C3: "Add experimental support for tasks to enable tracking durable requests with polling and deferred result retrieval" (SEP-1686).
  - C4: Governance/process updates formalized in this revision: governance structure (SEP-932), Working Groups and Interest Groups (SEP-1302), SDK tiering system (SEP-1730).
  - C5: JSON Schema 2020-12 established as default schema dialect (SEP-1613).
- notes: changes are now driven by numbered SEPs (Specification Enhancement Proposals) — process formalization visible in the changelog itself

## [P1-4] MCP Blog — The 2026-07-28 Specification Release Candidate
- url: https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/
- type: docs
- published: 2026-05-21
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official MCP project blog announcing its own spec RC; primary source for spec roadmap
- claims:
  - C1: RC locked 2026-05-21; final spec to be published 2026-07-28 — a ten-week validation window for SDK maintainers/implementers.
  - C2: Largest revision since launch: delivers "a stateless core that scales on ordinary HTTP infrastructure" — eliminates the `initialize` handshake and `Mcp-Session-Id` header (no sticky routing / shared session stores needed).
  - C3: Formal Extensions framework (reverse-DNS IDs, negotiated via capabilities, separate ext-* repos, version independently); two official extensions launch: MCP Apps ("server-rendered user interfaces" in sandboxed iframes) and Tasks (graduated from experimental).
  - C4: Authorization hardening across six SEPs incl. issuer validation and OIDC compliance improvements.
  - C5: New feature lifecycle policy: Active → Deprecated → Removed with "at least twelve months between deprecation and removal"; Roots, Sampling, and Logging are marked deprecated in this RC.
- contradicts: — (but note: C5 deprecating Sampling/Roots/Logging means 2025-11-25-era features have short lifespans; relevant to KQ6 wait-or-adopt)
- notes: stateless core is itself a breaking architectural change — "maturity" claims should be qualified

## [P1-5] MCP Governance and Stewardship (official docs)
- url: https://modelcontextprotocol.io/community/governance
- type: docs
- published: undated (current as of access; governance formalized via SEP-932/SEP-1302 in 2025-11-25 cycle)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official project governance document
- claims:
  - C1: "Model Context Protocol has been established as Model Context Protocol a Series of LF Projects, LLC" — i.e., legally under Linux Foundation Projects.
  - C2: Hierarchical technical governance modeled on Python/PyTorch: Lead Maintainers (BDFL, final authority) → Core Maintainers → Maintainers → Contributors; together the "MCP Steering Group".
  - C3: "Membership in the technical governance process is for individuals, not companies... there are no seats reserved for specific companies."
  - C4: Current Lead Maintainers: David Soria Parra (Anthropic) and Den Delimarsky (Microsoft). Core Maintainers include Nick Cooper (OpenAI), Clare Liguori (AWS), Kurtis Van Gent, Caitie McCaffrey, Paul Carleton, Peter Alexander, Nick Aldridge.
  - C5: Spec changes must go through Specification Enhancement Proposals (SEPs); Working Groups produce SEPs/implementations, Interest Groups articulate problems; Core Maintainers meet bi-weekly.
  - C6: Code/spec under Apache 2.0; docs under CC BY 4.0.
- notes: company affiliations of maintainers are not listed on this page (cross-referenced from public bios/news); individual-based membership but maintainers span Anthropic/Microsoft/OpenAI/AWS in practice

## [P1-6] Anthropic — Donating MCP and establishing the Agentic AI Foundation
- url: https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation
- type: vendor
- published: 2025-12-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official vendor announcement; primary for the event itself, but adoption stats are self-reported
- claims:
  - C1: 2025-12-09 — Anthropic donated MCP to the Agentic AI Foundation (AAIF), "a directed fund under the Linux Foundation"; co-founded by Anthropic, Block, and OpenAI, with support from Google, Microsoft, AWS, Cloudflare, and Bloomberg.
  - C2: MCP governance "remains unchanged": "The project's maintainers will continue to prioritize community input and transparent decision-making."
  - C3: Self-reported adoption stats at donation time: "over 10,000 active public MCP servers", "97M+ monthly SDK downloads" (Python+TypeScript), adoption by ChatGPT, Cursor, Gemini, Microsoft Copilot, VS Code.
  - C4: Other founding AAIF projects: Goose (Block) and AGENTS.md (OpenAI).
- notes: adoption numbers are vendor self-reported → tier D for truth-of-claim, flag for P2/SKEPTIC cross-check

## [P1-7] GitHub Blog — MCP joins the Linux Foundation
- url: https://github.blog/open-source/maintainers/mcp-joins-the-linux-foundation-what-this-means-for-developers-building-the-next-era-of-ai-tools-and-agents/
- type: blog
- published: 2025-12-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major vendor (GitHub/Microsoft) corroboration of the LF transfer, with its own Octoverse data
- claims:
  - C1: Confirms Anthropic donating MCP to AAIF managed by Linux Foundation, framed as vendor-neutral governance: "Linux Foundation governance processes support equal contribution rights."
  - C2: Octoverse 2025 signals: "MCP achieved 37,000 GitHub stars within eight months"; 1.13M public repos import an LLM SDK (+178% YoY).
- notes: corroborates P1-6 from a second company; star counts are weak proxies for production adoption

## [P1-8] TechCrunch — OpenAI adopts rival Anthropic's standard (MCP)
- url: https://techcrunch.com/2025/03/26/openai-adopts-rival-anthropics-standard-for-connecting-ai-models-to-data/
- type: news
- published: 2025-03-26
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting of a public CEO announcement
- claims:
  - C1: 2025-03-26 — OpenAI announced MCP support across products: available immediately in the Agents SDK, with ChatGPT desktop app and Responses API support "coming soon".
- notes: paired with primary source P1-9

## [P1-9] Sam Altman (X post) — MCP support announcement
- url: https://x.com/sama/status/1904957253456941061
- type: vendor
- published: 2025-03-26
- accessed: 2026-06-11 (via search; post text widely mirrored)
- reliability: B
- why-this-tier: primary first-party statement by OpenAI CEO; B because social post, self-interested
- claims:
  - C1: Verbatim: "people love MCP and we are excited to add support across our products. available today in the agents SDK and support for chatgpt desktop app + responses api coming soon!"
- notes: this is the moment MCP stopped being an Anthropic-only standard — competitor adoption

## [P1-10] TechCrunch + Demis Hassabis (X) — Google embraces MCP
- url: https://techcrunch.com/2025/04/09/google-says-itll-embrace-anthropics-standard-for-connecting-ai-models-to-data/ (and https://x.com/demishassabis/status/1910107859041271977)
- type: news
- published: 2025-04-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting + primary CEO statement
- claims:
  - C1: 2025-04-09 — Google DeepMind CEO Demis Hassabis announced MCP support for Gemini models and SDK. Verbatim: "MCP is a good protocol and it's rapidly becoming an open standard for the AI agentic era."
- notes: Google simultaneously pushed its own A2A protocol (announced 2025-04-09) — positioned as complementary, relevant to KQ5

## [P1-11] Microsoft Windows Blog — Securing MCP on Windows (Build 2025)
- url: https://blogs.windows.com/windowsexperience/2025/05/19/securing-the-model-context-protocol-building-a-safer-agentic-future-on-windows/
- type: vendor
- published: 2025-05-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official Microsoft announcement at Build 2025
- claims:
  - C1: 2025-05-19 — Windows 11 to support MCP natively ("early preview"; Windows exposing capabilities as MCP servers, private dev preview).
  - C2: Verbatim: "We are also working with others in the ecosystem such as Anthropic and the MCP Steering Committee to help MCP to meet increasing security needs with continued agentic innovation."
- notes: Microsoft's framing is security-first — Windows blog details agentic security architecture for MCP

## [P1-12] TechCrunch — GitHub, Microsoft join MCP steering committee
- url: https://techcrunch.com/2025/05/19/github-microsoft-embrace-anthropics-spec-for-connecting-ai-models-to-data-sources/
- type: news
- published: 2025-05-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting of Build 2025 announcements
- claims:
  - C1: 2025-05-19 (Build 2025) — GitHub and Microsoft joined the MCP steering committee; Microsoft co-designed the updated authorization spec; GitHub built the MCP server registry service with the steering committee.
- notes: corroborated by Xinhua and others; ties Microsoft to the OAuth work later visible in 2025-06-18 spec (P1-2 C3/C4)

## [P1-13] AWS Open Source Blog — Open Protocols for Agent Interoperability Part 1
- url: https://aws.amazon.com/blogs/opensource/open-protocols-for-agent-interoperability-part-1-inter-agent-communication-on-mcp/
- type: vendor
- published: 2025-05-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official AWS announcement
- claims:
  - C1: Verbatim: "Demonstrating our commitment to these open standards, AWS is joining the steering committee for MCP." (2025-05-19)
  - C2: AWS positions itself as multi-protocol: "By supporting multiple protocols, we ensure developers can build breakthrough agentic applications without being tied to one standard."
- notes: AWS later shipped MCP across Bedrock AgentCore (2025-07 preview, MCP server GA), Amazon Connect MCP support (2025-11), AgentCore stateful MCP features (2026-03) — per AWS what's-new pages surfaced in search

## [P1-14] MCP Blog — The 2026 MCP Roadmap
- url: https://blog.modelcontextprotocol.io/posts/2026-mcp-roadmap/
- type: docs
- published: 2026-03-09
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official project roadmap, primary source for project direction
- claims:
  - C1: 2026 priorities: (1) transport evolution/scalability incl. stateless sessions, (2) agent communication (Tasks iteration: retry semantics, expiry policies), (3) governance maturation (contributor ladder, Working Groups can accept SEPs in-domain without full Core Maintainer review), (4) enterprise readiness (audit trails, SSO auth, gateways) "primarily through extensions rather than core spec changes."
  - C2: No fixed release-train: "Working Groups drive the timeline for their deliverables"; "A release-oriented roadmap implies a level of predictability that open-standards work rarely has."
- notes: explicit admission that the spec timeline is not fully predictable — relevant to maturity assessment

## [P1-15] Wikipedia — Model Context Protocol (cross-check)
- url: https://en.wikipedia.org/wiki/Model_Context_Protocol
- type: docs
- published: continuously updated; accessed version 2026-06
- accessed: 2026-06-11
- reliability: C
- why-this-tier: tertiary aggregator, useful for date cross-checks only
- claims:
  - C1: MCP introduced by Anthropic 2024-11-25; donated to AAIF (Linux Foundation directed fund) in December 2025.
- notes: used only to corroborate launch date (2024-11-25 announcement; first spec version ID 2024-11-05)
