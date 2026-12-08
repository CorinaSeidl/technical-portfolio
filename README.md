# Corina Seidl | Technical BizOps portfolio

I build internal tools, workflow automation, and agent integrations for founder-led teams. At Church of Ambrosia, a PostgreSQL tagging pipeline I built cut manual feedback review time by **85%**. At TrueChoice Index, I built the first TypeScript API and Model Context Protocol (MCP) server so AI agents could look up source-linked product evidence.

[Portfolio website](https://corinaseidl.com) · [LinkedIn](https://www.linkedin.com/in/corina-seidl/)

## Start with a demo

| Business problem | What I built | What you can verify |
| --- | --- | --- |
| **Operations OS** · A release can report success even when the destination fails its acceptance check. | A Python workflow engine that checks prerequisites, verifies the destination, and records the outcome. | [Run the browser demo](https://corinaseidl.com/operations-os-demo). Compare an accepted release with a rejected one and inspect the cleanup and audit record. [Python source](samples/operations-os/scripts/operations_kernel.py) · [Tests](samples/operations-os/tests/test_operations_kernel.py) |
| **TrueChoice MCP** · An AI agent needs to retrieve product evidence, including its source and coverage gaps. | A TypeScript MCP server with SKU lookup and category search. | [Open the public MCP demo](https://github.com/CorinaSeidl/truechoice-mcp-demo) and run `npm ci && npm test`. The test client discovers the tools, retrieves a synthetic evidence record, runs a search, and checks the missing-record response. |
| **TrueChoice Pipeline** · An evidence revision needs approval for that specific version before it goes live. | A versioned publication workflow that checks approval before release. | [Watch the two-minute walkthrough](Pipeline_Replay_Walkthrough.mp4?raw=true) or [run the synthetic replay](pipeline.md). See an approved version publish and a revised record with stale approval get rejected. |

The public demos use synthetic inputs. The 85% figure is from the separate PostgreSQL feedback workflow at Church of Ambrosia.

### MCP server in action

![Actual MCP protocol test output showing synthetic oat-product evidence, its source page and lot scope, an evidence gap, and a structured missing-record error](assets/mcp-server-in-action.png)

The public test client connects over stdio and calls the same lookup and search tools an AI application can discover. [Run the protocol test](https://github.com/CorinaSeidl/truechoice-mcp-demo#run-the-protocol-walkthrough).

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
