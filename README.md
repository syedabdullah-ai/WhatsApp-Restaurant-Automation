# WhatsApp Restaurant Automation

A portfolio workflow by **Syed Muhammad Abdullah** that demonstrates how an n8n AI agent could answer restaurant menu questions, consult FAQ data and prepare confirmed orders through an optional WhatsApp integration.

[![n8n Workflow](https://img.shields.io/badge/n8n-workflow-EA4B71?logo=n8n&logoColor=white)](https://n8n.io/)
[![Groq](https://img.shields.io/badge/Groq-gpt--oss--20b-F55036)](https://groq.com/)
[![Google Sheets](https://img.shields.io/badge/Google%20Sheets-demo%20data-34A853?logo=googlesheets&logoColor=white)](https://docs.google.com/spreadsheets/)
![Status](https://img.shields.io/badge/status-sanitized%20portfolio%20template-64748b)

> **Safe by default:** This public export is inactive. The WhatsApp webhook, outbound WhatsApp HTTP request and order append tool are disabled. It contains no production credentials, document IDs, account IDs, private endpoint URLs, customer information or chat transcripts. It is not a deployed restaurant or WhatsApp service.

## What it demonstrates

- **Conversational interface:** n8n Chat Trigger for an isolated test conversation, with a second WhatsApp/WSAPI webhook path for configured sandbox use.
- **Language-aware assistant:** Groq-hosted `openai/gpt-oss-20b` and prompt instructions for Roman Urdu/Hinglish replies using Latin characters and PKR.
- **Tool-connected responses:** separate Google Sheets tools for inventory/availability and FAQs; the agent is instructed to consult inventory before quoting price.
- **Conversation context:** Simple Memory with a 10-message window and per-session key expressions.
- **Order capture design:** a Google Sheets append tool prepares a fictional order with alias, items, quantity, date and fixed `Pending` status, only after explicit confirmation when enabled in an isolated sandbox.
- **Reply routing:** the IF node selects the configured WSAPI reply path when a webhook initiated the run.

## Workflow architecture

![Diagram](docs/workflow.svg)

<details>
<summary>Text diagram (all 11 nodes)</summary>

```mermaid
flowchart LR
    C["Chat Trigger"] --> A["AI Agent"]
    W["WSAPI Webhook (disabled)"] --> F["Only WSAPI Text Messages"] --> A
    G["Groq Chat Model"] -. language model .-> A
    M["Simple Memory: 10 messages"] -. memory .-> A
    I["Inventory: Google Sheets read"] -. tool .-> A
    Q["FAQS: Google Sheets read"] -. tool .-> A
    O["Order: Sheets append (disabled)"] -. tool .-> A
    A --> B{"From WSAPI?"}
    B -->|true| H["Send WSAPI Reply (disabled)"]
```

The false branch has no separate send node; n8n Chat Trigger uses the normal chat workflow response from the agent, subject to the installed n8n version's chat response configuration.

</details>

## Repository contents

| File | Purpose |
|---|---|
| [workflow.json](workflow.json) | Credential-free, inactive n8n template with 11 nodes |
| [docs/workflow.svg](docs/workflow.svg) | Original diagram derived from the exported nodes |
| [samples/Inventory.csv](samples/Inventory.csv) | Fictional menu, price and availability rows |
| [samples/FAQS.csv](samples/FAQS.csv) | Fictional restaurant FAQ data |
| [samples/Orders.csv](samples/Orders.csv) | Empty order sheet with example column headers |
| [docs/sandbox-setup.md](docs/sandbox-setup.md) | Import and safe configuration guide, test cases and limitations |
| [scripts/validate-template.mjs](scripts/validate-template.mjs) | Offline JSON topology and privacy checks |

## Quick start (sandbox only)

1. Open your own n8n instance and import [workflow.json](workflow.json) into a new inactive workflow.
2. Create a new **test-only** Google Sheet with tabs named `Inventory`, `FAQS`, and `Orders`; populate only fictional rows from `samples/`.
3. In each Google Sheets node, select a new test credential and your test spreadsheet. Configure Groq via n8n's credential manager; do not paste keys into JSON or GitHub.
4. Start with the internal Chat Trigger. Keep the webhook, Order tool and HTTP reply disabled until independently reviewed. Use only fictional prompts.
5. Follow [the sandbox setup guide](docs/sandbox-setup.md) before wiring up any external messaging or writes.

For a local structural check with Node.js:

```bash
node scripts/validate-template.mjs
```

## Example conversations (illustrative, not captured execution)

- **Menu:** “Zinger burger ki price kya hai?” → the assistant should consult Inventory, then reply with the fictional PKR price and availability.
- **FAQ:** “Delivery available hai?” → it should consult FAQS, not invent delivery conditions.
- **Order:** “Demo Guest, ek burger aur do fries.” → it should verify items, summarize the request, and obtain explicit confirmation. With the disabled write tool it must not claim an order has been saved.

## Validation and scope

The public template was reviewed for valid JSON, 11 uniquely named nodes, 10 valid directed connections, disabled external/write entry points, empty pinned data, no credential references, and no live HTTP endpoint. This is **static validation**, not a live test of n8n, Groq, Google Sheets, or WhatsApp delivery.

Order status lookup/update, stock decrement, payment, fulfillment, customer authentication, delivery scheduling and retry-safe deduplication are **not implemented**. The AI can make mistakes; prompt instructions alone do not enforce inventory correctness, order confirmation or business logic. See the setup guide for security prerequisites before considering anything beyond a private test.

---

Built as a practical automation portfolio project. All publicly included catalog and FAQ data are fictional.
