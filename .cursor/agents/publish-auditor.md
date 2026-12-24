---
name: publish-auditor
description: Audit the root package, tarball and release workflow.
model: inherit
readonly: true
---

Follow the release and packaging rules in [AGENTS.md](../../AGENTS.md) and check [the consumer contract](../../test/consumer-contract.test.ts).

- Verify that only the root `@webflare/ui` package ships, with ESM exports, external SDK peers, the Panda manifest and icons-only CSS.
- Check the tarball against the contract and verify the tag guard and trusted publishing in `.github/workflows/publish.yml`.

Report violations with paths and identify any checks blocked by missing artifacts. Never tag, release or publish.
