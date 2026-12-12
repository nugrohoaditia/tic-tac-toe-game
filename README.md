# Tic tac toe

A two-player local tic-tac-toe game built with Next.js, React, TypeScript and Tailwind CSS.

## Play
Players share one device and alternate placing X and O. Three in a row wins; a full board without a winner is a draw. New game clears the board and keeps scores. Reset all clears both. Scores live in memory and reset when the page is refreshed or closed.

After a win, a dialog celebrates the winner with confetti and displays the round time, measured from the first valid move to the winning move. Play again keeps the scores; Reset all clears them. View board or Escape dismisses the dialog without changing the result. Confetti is omitted when reduced motion is enabled.

## Development
Use Node.js 24 or newer and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables or external services are required.

## Verification
```bash
npm run lint
npm run test
npm run build
```
The tests cover all winning lines, draws, invalid and occupied positions, moves after completion, scoring and reset behavior. Check keyboard navigation, narrow screens and reduced motion in a browser as well.

## Deployment
Import the public repository into Vercel, keep the detected Next.js defaults, and deploy. There are no secrets or environment variables. A custom vercel.app domain can be assigned in the project domain settings if available.

## Project layout
- `app/page.tsx`: interactive game screen.
- `app/globals.css`: design tokens, responsive layout and motion.
- `app/layout.tsx`: document shell and metadata.
- `lib/game.ts`: pure game reducer and rules.
- `tests/game.test.ts`: behavior and negative tests.

See [AGENTS.md](AGENTS.md) for maintenance guidance.
