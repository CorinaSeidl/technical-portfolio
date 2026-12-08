# TrueChoice Pipeline architecture walkthrough

TrueChoice Index turns product evidence into versioned, source-linked records. I designed the product record and provenance model and led the first API and MCP implementation. This standalone public replay demonstrates a publication decision against an invented record.

[Watch the two-minute recording](Pipeline_Replay_Walkthrough.mp4?raw=true) · [Read the fixture](https://github.com/CorinaSeidl/technical-portfolio/blob/b33e12bec7c23b0a7be7eaf8f98659acbf74e846/samples/pipeline-replay/fixture.json)

## Run the replay

From the repository root with Node.js 22 or later:

```sh
node samples/pipeline-replay/replay.mjs
```

The command prints the input, the accepted publication, the rejected correction, and the replay result. Its assertions stop the run if a stale approval publishes or if two runs disagree.

## How the record moves

```mermaid
flowchart TD
  A["Source-linked fixture"] --> B["Project and hash candidate"]
  B --> C{"Approval hash matches?"}
  C -->|Yes| D["Publish version"]
  C -->|No| E["Reject and keep in review"]
```

| Step | What the sample shows | Code |
| --- | --- | --- |
| Project | The moisture claim retains its report reference and page. The projection emits fields in a fixed order and hashes the resulting bytes with SHA-256. | [Projection](https://github.com/CorinaSeidl/technical-portfolio/blob/b33e12bec7c23b0a7be7eaf8f98659acbf74e846/samples/pipeline-replay/replay.mjs#L7-L16) |
| Publish | The synthetic reviewer approves the exact version carrying 6.2% moisture. The release gate moves that candidate to published. | [Approval and release](https://github.com/CorinaSeidl/technical-portfolio/blob/b33e12bec7c23b0a7be7eaf8f98659acbf74e846/samples/pipeline-replay/replay.mjs#L18-L29) |
| Reject | A correction changes the moisture value to 6.4% and produces a new hash. The earlier approval fails the equality check and the new candidate stays in review. | [Correction and assertions](https://github.com/CorinaSeidl/technical-portfolio/blob/b33e12bec7c23b0a7be7eaf8f98659acbf74e846/samples/pipeline-replay/replay.mjs#L31-L38) |
| Replay | Two runs produce identical outcomes, source references and version hashes. | [Replay assertion](https://github.com/CorinaSeidl/technical-portfolio/blob/b33e12bec7c23b0a7be7eaf8f98659acbf74e846/samples/pipeline-replay/replay.mjs#L54-L56) |

Binding approval to the served bytes makes the review decision specific to what readers will see. A material correction requires another review.

The portfolio replay models one release guard in memory. The broader pipeline uses tagged contracts, publication exclusions, identifier checks and conformance cases. The earlier synthetic fixture demonstrates the identifier gate in the pipeline projection. [Watch the 40-second projection demo](TrueChoice_Pipeline_Synthetic_Walkthrough.mp4?raw=true)

[Back to the technical portfolio](README.md)
