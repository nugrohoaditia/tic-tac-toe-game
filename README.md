<div align="center">

# Tic tac toe

**A little friendly competition, made for two.**

Take turns, find your three in a row, and celebrate the win.

[Play the game](https://tic-tac-toe-game-aditia.vercel.app) · [Report an issue](https://github.com/nugrohoaditia/tic-tac-toe-game/issues)

</div>

![Tic tac toe game board and scoreboard on desktop](docs/images/game.png)

## A classic with a little personality

Two players share a device and take turns placing X and O. Line up three marks horizontally, vertically, or diagonally to win. Fill the board without a winning line and the round ends in a draw.

- **A reason to celebrate** — a winning round brings confetti, a result dialog, and the time taken from the first move.
- **Keep the rivalry going** — the scoreboard tracks wins and draws for the current session.
- **Make it a rematch** — start a new game without losing the score, or reset the board and scores together.
- **Play your way** — use a mouse, touch, or keyboard. The layout adapts to smaller screens and respects reduced-motion preferences.

<details>
<summary>See the mobile layout</summary>
<br>
<img src="docs/images/mobile.png" alt="Tic tac toe game on a narrow mobile screen" width="390">
</details>

## How to play

1. Player X chooses an empty square. Player O goes next.
2. Keep alternating until someone makes a line of three or the board is full.
3. After a win, choose **Play again** to keep the scores or **Reset all** to clear them.
4. Choose **View board** or press Escape to dismiss the result dialog without resetting the game.

**New game** clears the board but keeps the scoreboard. **Reset all** clears both. Scores are stored in memory for the current page session and disappear when the page is refreshed or closed.

## Run it locally

You'll need **Node.js 24** and npm. Clone the repository and install its locked dependencies:

```bash
git clone https://github.com/nugrohoaditia/tic-tac-toe-game.git
cd tic-tac-toe-game
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The game itself needs no environment variables, accounts, or database.

## Built with

| Technology | Role |
| --- | --- |
| Next.js and React | Application framework and interface |
| TypeScript | Typed game logic and components |
| Tailwind CSS and CSS | Styling, layout, and animation |
| Nunito | Rounded sans-serif typeface, self-hosted through `next/font` |
| Vercel | Production hosting |

## Project guide

```text
app/
  globals.css       Design tokens, layout, and animation
  layout.tsx        Document metadata and font configuration
  page.tsx          Game screen and round timing
  win-dialog.tsx    Victory dialog and confetti
lib/
  game.ts           Pure game reducer and rules
tests/
  game.test.ts      Game logic and negative tests
docs/images/        Screenshots used by this README
```

For architecture, invariants, accessibility, and contributor instructions, see [AGENTS.md](AGENTS.md).

## Checks

```bash
npm run lint
npm run test
npm run build
```

The automated game tests cover all eight winning lines, draws, invalid or occupied squares, moves after a completed game, scoring, and resets. For changes to the interface, also check keyboard navigation, mobile layout, reduced motion, and the win dialog in a browser.

## Deployment

The live game is hosted on [Vercel](https://tic-tac-toe-game-aditia.vercel.app). A new deployment can be made by importing the repository into Vercel with its default Next.js settings, or by running `vercel deploy --prod` from a linked project. No runtime environment variables are needed.

---

<div align="center">Made for playing together.</div>
