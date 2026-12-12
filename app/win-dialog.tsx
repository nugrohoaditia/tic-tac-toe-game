"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Player } from "@/lib/game";

type Props = { winner: Player | null; elapsed: number; onRestart: (action: "new" | "reset") => void };

export function WinDialog({ winner, elapsed, onRestart }: Props) {
 const dialog = useRef<HTMLDialogElement>(null);
 useEffect(() => {
  if (winner && dialog.current && !dialog.current.open) dialog.current.showModal();
 }, [winner]);

 function restart(action: "new" | "reset") {
  dialog.current?.close();
  onRestart(action);
 }

 const seconds = Math.floor(elapsed / 1000);
 const duration = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
 return <dialog ref={dialog} className="win-dialog" aria-labelledby="win-title" aria-describedby="win-description">
  {winner && <>
   <div className="confetti" aria-hidden="true">{Array.from({ length: 48 }, (_, i) => <span key={i} className={`confetti-piece confetti-color-${i % 4}`} style={{ "--position": `${(i * 37) % 100}%`, "--delay": `${(i % 8) * 0.12}s`, "--drift": `${(i % 5 - 2) * 28}px`, "--spin": `${(i % 2 ? 1 : -1) * (360 + (i % 3) * 180)}deg` } as CSSProperties} />)}</div>
   <div className="win-content">
    <p className="win-kicker">A little victory</p>
    <div className={`winner-mark ${winner === "X" ? "mark-x" : "mark-o"}`} aria-hidden="true">{winner}</div>
    <h2 id="win-title">Player {winner} wins!</h2>
    <p id="win-description" className="win-description">Three in a row. Beautifully played.</p>
    <div className="win-duration"><span>Round time</span><strong>{duration}</strong></div>
    <div className="win-actions"><button type="button" className="primary" autoFocus onClick={() => restart("new")}>Play again</button><button type="button" className="secondary" onClick={() => restart("reset")}>Reset all</button></div>
    <form method="dialog"><button className="view-board" type="submit">View board</button></form>
   </div>
  </>}
 </dialog>;
}
