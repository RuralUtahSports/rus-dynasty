# Definition of done

For each scoped change, copy the checklist into the PR description and record evidence next to each item.

- [ ] Scope and starting commit identified; protected production surfaces unchanged.
- [ ] Existing baseline captured (pass/fail counts and exact command).
- [ ] Repro or clear acceptance criteria established.
- [ ] Minimal patch, no unrelated edits; owner approval for scope expansion.
- [ ] Relevant regression tests pass. Full `node --test tests/*.cjs` results recorded; no silent baseline exceptions.
- [ ] If UI changed: local mobile and desktop checks, console, relevant journey; note real-device coverage.
- [ ] If game engine changed: reproducible multi-season or scenario tests, classification/record invariants as applicable.
- [ ] If saves changed: local synthetic save/restore, retry/conflict/failure, rollover and migration tests.
- [ ] If community/analytics changed: offline fixtures; consent preserved; no live data writes.
- [ ] Independent QA re-check and diff review; no new unresolved critical findings.
- [ ] Rollback plan, known limits, and owner-facing summary.
- [ ] Explicit owner authorization before merge/deploy.

Use PASS / FAIL / NOT RUN / BLOCKED with supporting output, not guesses. A failing baseline is an open gate until explained and resolved or explicitly accepted by the owner.
