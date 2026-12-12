# Agent guide

## Product and scope
This is a small, local two-player tic-tac-toe game. Keep the UI, source, documentation, commits, and tests in English. Do not introduce accounts, a database, an AI opponent, tracking, or network services without an explicit request.

## Architecture
The App Router serves one page. The client component dispatches actions to the pure reducer in `lib/game.ts`. Its state contains the board, active player, winner, winning line, draw flag, and session scores. No state is persisted. Keep rule changes in the reducer, not in UI event handlers.

## Invariants
- X starts every new round; moves alternate.
- Invalid indices, occupied squares, and moves after a terminal result are ignored.
- Evaluate all eight winning lines before checking for a draw.
- A finished round increments exactly one score once.
- New game preserves scores; reset all resets board and scores.
- Do not mutate the existing state or the shared initial state.
- The win dialog appears only for a winner. Its round time runs from the first valid move to the winning move; resets discard the previous start time. Dismissing the dialog does not reset the game.

## UI and accessibility
Keep the board operable with keyboard and pointer. Each native button has a row, column, and current value as its accessible name. The status is a polite live region. Focus must remain visible. Respect reduced motion, use compositor-friendly animation and maintain usable touch targets. Keep all content usable at narrow viewport widths. Do not use color as the sole indicator of player identity or result.

## Commands
Run `npm ci`, `npm run lint`, `npm run test`, and `npm run build`. Node 24 is recommended; the built-in test runner executes TypeScript directly. If changing interactive behavior, test complete games, negative actions, keyboard navigation, and mobile sizing. Add tests for meaningful behavior changes.

## Design and dependencies
Keep the board the visual focus. Use the color and font tokens in `app/globals.css`, preserve sufficient contrast, and avoid ornamental dependencies. Tailwind CSS is available for utility-driven changes. Prefer native browser features and semantic HTML. Keep dependencies current and compatible; do not add a library for behavior the platform handles well.

## Deployment
Vercel detects Next.js automatically. No environment variables are required. Do not commit credentials, `.vercel`, build output, or `node_modules`. Verify the production deployment after changes and update this guide when behavior or commands change.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
