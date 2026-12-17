# RUS Dynasty development workflow

RUS Dynasty is a Utah high-school football dynasty simulator. The primary game is a large static HTML file (`index.html`) with inline JavaScript and CSS, distributed via GitHub Pages. `index (1).html` is a separate legacy file; do not assume it is the entry point. Standalone Node tests are under `tests/`; community functions are under `supabase/functions/`. Read the latest source and COMMUNITY_UPDATE.md before touching integrations.

## Authority and safety
- The project owner must explicitly approve merging or deploying. Work only on an isolated feature branch/worktree. Never commit or push to main, merge a PR, trigger deployment, alter production configuration, access real saves, or submit/approve/delete live community records without separate explicit authorization.
- Keep credentials, tokens, personal information, and live save exports out of commits, logs, prompts and reports. Use synthetic fixtures, disable analytics, intercept outbound requests in local browser testing, and do not call live Supabase or GA endpoints. Do not change dependencies, lockfiles or integrations merely to improve a report.
- These are workflow instructions, not a replacement for repository protections or session permissions. Do not relax sandbox/approval settings. Stop and ask on blockers or risky scope changes.
- The owner establishes scope. When asked to fix one issue, do not add features or redesign unrelated UI. Stop on owner pushback, explain meaningful tradeoffs, and re-scope before continuing.

## Team
For a substantial audit or change, the lead delegates independent investigation to relevant custom agents in parallel (normally <= 3 at a time). Use architect for scoped plans; engine_analyst for simulation/data; ui_reviewer for browser evidence; reliability_engineer for storage/privacy/integration; qa_verifier for independent tests. The builder alone implements an approved patch in the assigned worktree. Do not have overlapping writers edit index.html in parallel. For tiny tasks, stay single-agent. Do not claim agency tools were used if only a role checklist was followed.

## Required checks
1. Record starting commit/branch and baseline, from repository root: `node --version` and `node --test tests/*.cjs`. This is the existing native Node suite, not an npm build. No package.json or lint/build script at setup baseline; do not invent those results.
2. For engine changes, run targeted reproducible tests using the actual inline engine and synthetic saves; report seeds/teams/difficulties/seasons, assertions and limits. Do not bypass user confirmation in UI testing; test mocks may explicitly emulate it when testing engine only.
3. For UI changes, serve the candidate locally (e.g. `python3 -m http.server 8000 --bind 127.0.0.1`). Use a fresh browser context with all non-loopback network blocked; inspect desktop 1440x900 and mobile 390x844, console and key interactions. Test real iPhone separately if needed. If no browser is available, mark NOT RUN.
4. For persistence, test synthetic save/load, conflicting writes, storage failure/retry, import/export, rollover and old-save compatibility without real user data; for community, validate offline fixtures and do not publish records.
5. Run full tests again, compare baseline, inspect `git diff --check`, `git diff --stat` and actual diff. Explicitly distinguish PASS, FAIL, NOT RUN, and BLOCKED. Never hide baseline failures or equate a code review with passing tests.
6. Maintain DONE.md and PROGRESS.md; independent QA must report the actual evidence and reproduce regressions before declaring readiness. Show a PR/diff and rollback plan; wait for owner approval to merge or deploy.
