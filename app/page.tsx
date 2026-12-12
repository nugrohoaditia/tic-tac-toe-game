"use client";
import { useReducer, useRef, useState } from "react";
import { initialState, reducer } from "@/lib/game";
import { WinDialog } from "@/app/win-dialog";
export default function Home() {
 const [game, dispatch] = useReducer(reducer, initialState);
 const startedAt = useRef<number | null>(null);
 const [elapsed, setElapsed] = useState(0);
 function move(index: number, now: number) {
  const action = { type: "move" as const, index };
  const next = reducer(game, action);
  if (next === game) return;
  startedAt.current ??= now;
  if (next.winner) setElapsed(Math.max(0, now - startedAt.current));
  dispatch(action);
 }
 function restart(type: "new" | "reset") {
  startedAt.current = null;
  setElapsed(0);
  dispatch({ type });
 }
 const status = game.winner ? `Player ${game.winner} wins!` : game.draw ? "It's a draw!" : `Player ${game.turn}'s turn`;
 return <main className="shell mx-auto">
 <header className="header"><span className="brand-mark" aria-hidden="true">âœ³</span><span>The little game club</span><span className="header-right">A game for two</span></header>
 <div className="intro"><p className="intro-note">A little friendly competition</p><h1>Tic tac toe<span>.</span></h1><p>Two players. Nine squares. Your move.</p></div>
 <div className="game-layout"><section className="board-section" aria-label="Game board"><div className="board-top"><span>The game board</span><span>3 x 3</span></div>
 <div className="board" role="group" aria-label="Tic tac toe board">{game.board.map((mark, index) => <button key={index} type="button" className={`square ${mark === "X" ? "mark-x" : "mark-o"} ${game.line?.includes(index) ? "winning" : ""}`} aria-label={`Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}: ${mark || "empty"}`} aria-disabled={Boolean(mark || game.winner || game.draw)} onClick={() => move(index, Date.now())}>{mark}</button>)}</div><p className="board-hint">Take turns. Make a line. Have fun.</p></section>
 <aside className="sidebar" aria-label="Game information"><div className="turn-block"><p className="section-label">Right now</p><p className="turn-status" role="status" aria-live="polite">{status}</p><p className="turn-hint">{game.winner || game.draw ? "Ready for another round?" : "Pick an empty square to play."}</p></div>
 <div className="score-block"><div className="score-heading"><h2>Scoreboard</h2><span>This session</span></div><div className="scores"><div><span className="score-icon mark-x">X</span><span>Player X</span><strong>{game.scores.X}</strong></div><div><span className="score-icon score-draw">D</span><span>Draws</span><strong>{game.scores.draw}</strong></div><div><span className="score-icon mark-o">O</span><span>Player O</span><strong>{game.scores.O}</strong></div></div></div>
 <div className="actions"><button className="primary" onClick={() => restart("new")}>New game </button><button className="secondary" onClick={() => restart("reset")}>Reset all</button></div><p className="session-note">Scores stay until you refresh or leave.</p></aside></div><footer><span>Made for playing together</span><span>Good game, always.</span></footer><WinDialog winner={game.winner} elapsed={elapsed} onRestart={restart} /></main>;
}
