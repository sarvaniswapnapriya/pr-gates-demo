# pr-gates-demo

Tiny FAQ bot used to demo scope-based PR quality gates with Testkube.

## Layout

- `src/` app code (HTTP server and answer logic)
- `ai/` prompts, eval dataset and `eval.js` (stand-in for DeepEval, Promptfoo or Ragas)
- `tests/unit`, `tests/api` plain `node:test` suites, no dependencies
- `testkube/` TestWorkflows: `baseline-unit-tests` (scope=baseline), `api-smoke-tests` (scope=api), `ai-evals` (scope=ai), and `pr-gate-entrypoint`
- `agent/instructions.md` the prompt for the Testkube AI Agent
- `.github/workflows/pr-gate.yml` starts the gate on every PR

## Setup order

1. Push this repo to GitHub and replace `YOUR_ORG` in `testkube/*.yaml`.
2. Apply the four workflows: `testkube create testworkflow -f testkube/<file>.yaml` (or paste them in the dashboard).
3. In Testkube, connect the GitHub MCP Server (shared key, `Authorization: Bearer <your-github-token>`).
4. Create the AI Agent with the text from `agent/instructions.md` and enable its tools.
5. Create an AI Agent Trigger on `pr-gate-entrypoint` success.
6. Add `TK_ORGANIZATION`, `TK_ENVIRONMENT` and `TK_TOKEN` as repository secrets.
7. Open a PR.

## Local checks

```
npm test
npm run test:api
npm run eval
```
# pr-gates-demo
