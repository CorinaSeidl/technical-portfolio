# Corina Seidl | Technical portfolio

**[Try the Operations OS demo](https://corinaseidl.com/operations-os-demo)** · Run the public Python kernel and its 17 tests in your browser.

**Technical Chief of Staff · Founder · Hands-on systems builder**

I build APIs and workflows that make evidence, approvals, and execution traceable. At TrueChoice Index, I designed the source-linked product record and built the first TypeScript API and MCP server.

## Start here

| Project | What I built | How to verify |
| --- | --- | --- |
| **Operations OS** | A Python orchestration kernel with injectable adapters, readiness checks, verification, and cleanup. | [Run the Python kernel in your browser](https://corinaseidl.com/operations-os-demo) with adjustable synthetic inputs and inspect the execution trace and returned JSON, [read the Python kernel](samples/operations-os/scripts/operations_kernel.py) or [inspect the tests](samples/operations-os/tests/test_operations_kernel.py). The tests exercise failure paths and confirm completion only after evidence is recorded. |
| **TrueChoice Product Intelligence MCP** | A TypeScript MCP interface for source-attributed product lookup and structured search. | [Clone the public demo](https://github.com/CorinaSeidl/truechoice-mcp-demo) and run `npm ci && npm test`. The client starts the server, discovers tools, retrieves evidence, and checks a missing-record response. |
| **TrueChoice Pipeline** | A source-linked product data model with versioned contracts and deterministic publication. | [Watch the 40-second synthetic walkthrough](TrueChoice_Pipeline_Synthetic_Walkthrough.mp4?raw=true) or [read the case study](pipeline.md). The demo shows a refused projection, preserved provenance, and stable hashes on replay. |

**Technical skills demonstrated** · TypeScript, Node.js, Python, SQL and PostgreSQL, REST and OpenAPI, MCP, Next.js, Supabase, Temporal, Playwright, and GitHub Actions.

## More engineering evidence

| Project | What to review |
| --- | --- |
| [TrueChoice Platform](platform.md) | Next.js and Supabase architecture. The browser test follows a synthetic record through approval, independent verification, release, and withdrawal. |
| [TrueChoice Execution Control Plane](execution-control-plane.md) | Temporal recovery from persisted history. The synthetic restart test confirms the same workflow resumes with one execution and one notification. |
| [Domain Health API](https://github.com/CorinaSeidl/domain-health-api) | TypeScript SPF, DMARC, and MX diagnostics with an OpenAPI contract. The [offline demo branch](https://github.com/CorinaSeidl/domain-health-api/pull/12) shows a clean result and a partial DNS timeout. |

The MCP demo, Domain Health API, and the samples here contain public code. The TrueChoice case studies summarize verification from private repositories and use synthetic examples.

## More runnable code samples

| Project | What the sample demonstrates |
| --- | --- |
| [Numerology App](samples/numerology-app/calculation.test.ts) | Deterministic digit reduction with a calculation trace, input validation, leap-year handling, and timezone boundaries. |
| [SoulCraft Apotheca](samples/SouCraft-Apotheca/client/src/lib/checkout-status.test.ts) | Checkout polling while payment is pending, with explicit stop conditions for confirmation and exhausted retries. |
| [F2M](samples/f2m/check_handoff.py) | A synthetic split-repo handoff that demonstrates the specification gate rejecting a missing production repo and accepting a complete handoff. |
| [App Starter Template](samples/app-starter-template/scripts/validate-spec.py) | The shared specification validator used by both the template and F2M. It checks required files and readiness metadata before implementation begins. |
| [VR Temple](samples/vr-temple/tests/commands.test.mjs) | The XR prototype's command parser and reversible state transitions. The checks cover the interaction logic. Headset and browser rendering are outside this sample. |
| [Market Edge Lab](samples/market-edge-lab/tests/test_simulator.py) | Decimal arithmetic and a paper-account test for a modeled net-positive opportunity. |

[Run the code samples](samples/README.md)
