# RUS Dynasty AI team

Use a current Codex local client with this branch checked out in a trusted workspace. Project custom agents are in .codex/agents/; they follow AGENTS.md. The lead is your main conversation (not a continuously running service). Roles inherit its selected model and permissions. Keep the parent session in a safe approval mode; instructions are not technical access controls.

Roles: architect (plan), builder (approved edits), ui_reviewer (visual/user journeys), qa_verifier (independent evidence), engine_analyst (football simulation and data), reliability_engineer (persistence/privacy/integration).

The pilot is an audit, not permission to modify the game. The official current configuration guide is https://developers.openai.com/codex/multi-agent.

## First mission (copy into Codex)
> Audit the current RUS Dynasty branch without changing any tracked game files. Delegate three independent read-only tasks to engine_analyst, ui_reviewer and qa_verifier (or reliability_engineer for save-specific failures). Verify baseline tests, simulated season invariants including recruiting, playoffs, Cup and job/realignment, and desktop/mobile UI or clearly state browser limitations. Block outgoing requests, use synthetic data, and do not touch live Supabase or analytics. Return prioritized findings with repro steps, evidence, confidence and a proposed fix plan. Do not implement, merge or deploy until the owner approves.

After approval for a particular fix, assign builder alone. Ask qa_verifier to independently validate, run existing and new checks, capture browser evidence if relevant, and prepare a draft PR; never auto-merge. Begin with up to three worker agents to manage usage. Raise limits only for demonstrated need.
