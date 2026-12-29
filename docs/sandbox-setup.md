# Safe sandbox setup

This is a sanitized snapshot of a workflow design, not a production service. It preserves the original 11-node topology and adds safer prompt requirements, fixed Pending status, placeholder resources and inactive/disabled defaults.

## 1 — Import without activating

- Use a compatible n8n release with built-in Chat Trigger, AI Agent, Groq model, Simple Memory, Google Sheets Tool, Webhook, Filter, IF and HTTP Request nodes.
- Import `workflow.json` as a **new inactive** workflow. Check that all 11 nodes and edges appear. Node versions are retained from the original export; actual import/runtime compatibility depends on your installed n8n version.
- Keep `WSAPI Webhook`, `Order`, and `Send WSAPI Reply` disabled. The workflow must not be activated or exposed to the public.
- Do not copy another person's accounts, endpoint identifiers, customer data, or credentials.

## 2 — Use isolated fictional data

Create your own blank test spreadsheet. Make three tabs named `Inventory`, `FAQS`, and `Orders`. Copy the corresponding CSV headers and fictional rows from `samples/`. The Orders CSV intentionally contains only headers.

In each Sheets node, replace `REPLACE_WITH_TEST_SPREADSHEET_ID` with your own test sheet, select the relevant tab, and select an n8n-managed Google credential scoped to the minimum data access needed. Use a separate test-only credential for appends if possible. Manually refresh/match columns where required by your installed node version.

| Tab | Columns |
|---|---|
| Inventory | Item, Price PKR, Available |
| FAQS | Question, Answer |
| Orders | Customer name, Food items, Quantity Ordered, Order Date, Status |

Use positive quantities and invented aliases. The sanitized template uses an n8n date expression in Asia/Karachi and writes only literal `Pending` status when the appending tool is enabled.

## 3 — Test the internal chat before connecting external services

Select your own Groq credential in the Groq Chat Model node; model identifier is `openai/gpt-oss-20b`. Confirm the model remains available to your account. Only use fictional inputs, since model requests leave n8n for the provider. The agent sends chat text and tool evidence to the model provider when configured.

The internal Chat Trigger and agent can be tested with the Google read tools and the write/reply/webhook nodes disabled. If a disabled AI tool is incompatible with your n8n version, temporarily disconnect the Order tool while testing; do not enable writing merely to get a test to execute. Do not interpret an assistant narrative as evidence that an external action occurred.

| Case | Input or scenario | Expected behavior |
|---|---|---|
| Menu lookup | “Zinger burger ki price?” | Consult Inventory, reply in PKR using fictional price |
| Out-of-stock item | “Chocolate Shake mil sakta hai?” | Check Inventory, state unavailable |
| Unknown item | “Sushi available hai?” | State not in fictional menu; do not invent |
| FAQ | “Delivery available hai?” | Consult FAQS, use only fictional policy |
| Order without confirmation | “Demo Guest, ek burger.” | Show summary; ask explicit confirmation; do not append |
| Order tool disabled | Confirm a fictional order | Do not claim saved; acknowledge unavailable |
| Confirmed sandbox order | Only after approved sandbox setup | Append one Pending row, verify row in test sheet manually |
| Non-text webhook | Synthetic test payload with missing text | Filter out before agent |
| WhatsApp route | Only after sandbox permission/configuration | IF true branch selects configured reply node; no live send in static tests |
| Failure or duplicate message | Provider retry or tool error | Do not claim success; design explicit idempotency before enabling live writes |

## 4 — Optional future WhatsApp sandbox (not enabled)

The original workflow includes a WSAPI webhook and HTTP POST reply. The public template uses a placeholder path, header authentication configured in the node, an invalid reserved example domain, and a placeholder instance header. **Never enable it as-is.** Consult your own messaging provider's current authorized test API documentation and configure the actual endpoint, authentication and test sender routing only inside your private n8n credential store. Use a provider-approved sandbox and consented test recipient; keep the workflow inactive and validate incoming authentication/signatures, request schema, sender identity, replay protection and rate limits first. The existing text filter only checks event type and nonempty text, not full payload authenticity.

The reply node's sender and text expressions reflect the original WSAPI data shape (`body.eventData.sender.id`, `$json.output`). These must be checked against your own provider's sandbox API before any authorized test; do not expose the original instance identifier or endpoint.

## 5 — Production hardening not included

- Do not use actual personal details, private chats or real customer orders in tests. Only synthetic aliases and menus are included here. Turn off successful/error execution data saving for private test workflows where supported; check vendor retention policies.
- Use authentication, scoped credentials, webhook signature verification, anti-replay controls, explicit order confirmation state, server-side price and quantity validation, idempotency keys, transactional inventory updates and audit logging outside the language-model prompt.
- Do not enable public WhatsApp messaging or writes without owner permission, recipient consent, provider policy compliance and end-to-end sandbox tests. Credentials belong in n8n's credential manager, never in files or commits.
- Memory currently uses the webhook sender identifier or chat session ID with a 10-message window. Before any real use, obtain consent, enforce isolation and retention/deletion policies, and replace identifiers with scoped pseudonymous keys where practical.
- There is no order-status lookup or update tool, payment processing, stock decrement, fulfillment, delivery scheduling, dispute handling, or human handoff queue. The workflow is not production-ready.

## Verification performed

Static JSON parsing and structural validation only. The original topology is retained, but the public template has not been executed against n8n Cloud, a live messaging account, Groq, or Google Sheets. No external messages were sent and no order/customer data was written.

References for configuration: [n8n docs](https://docs.n8n.io/), [n8n Google Sheets integration](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/), [n8n credentials](https://docs.n8n.io/credentials/).
