# TrueChoice Index · From design-partner questions to an AI-readable product record

**My role:** Founder and builder. I led early partner discovery, secured a signed design-partner LOI, and built the evidence record for the partner’s first SKU.

## The partner problem

A nutrition brand wanted shoppers and AI tools to answer questions about independent testing, ingredient origins, and nutrition per serving. The source material covered different things. A serving-level nutrition value could come from the label, while a lab report could support a narrower measurement. Someone using the data needed to know which source supported each answer and where evidence was missing.

## What I shipped for review

I normalized the first SKU’s product information and lab evidence into a source-linked record and an AI-readable listing. I used the partner’s review of the prototype to refine the questions it needed to support. I built the TypeScript read API and MCP interface around that evidence model, with SKU lookup and category search for AI clients.

The result was a reviewable record for one real product. A reader could trace the available nutrition and testing evidence to its source and see where the supplied documents left gaps.

## The technical decision

I tied evidence to the specific measurement and its scope. That lets a client distinguish a label value per serving from a lab finding tied to a particular sample. I also tied publication approval to the record version and channel. CI exercised the read path for an approved version and confirmed that withdrawal removed public access. [Platform architecture and validation](platform.md)

## See the lookup with synthetic data

![Protocol test output showing a product lookup, its source and lot scope, a coverage gap, and a missing-SKU error](assets/mcp-server-in-action.png)

1. Look up `synthetic-oat-001`. The response includes a moisture measurement, its source page, and the synthetic lot it covers.
2. Read the coverage gap. The fixture supplies no evidence for other lots.
3. Request a missing SKU. The server returns a structured `not_found` error.

The public example uses fictional products and evidence. [MCP demo and run instructions](https://github.com/CorinaSeidl/truechoice-mcp-demo#see-the-server-in-action) · [Protocol integration test](https://github.com/CorinaSeidl/truechoice-mcp-demo/blob/c2fb7552660c900edb951e56aeb1a18675ca118f/src/demo.ts)
