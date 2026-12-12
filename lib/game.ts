export type Player = "X" | "O";
type State = { board: (Player | null)[]; turn: Player; winner: Player | null; draw: boolean; line: readonly number[] | null; scores: { X: number; O: number; draw: number } };
type Action = { type: "move"; index: number } | { type: "new" } | { type: "reset" };
const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]] as const;
export const initialState: State = { board: Array(9).fill(null), turn: "X", winner: null, draw: false, line: null, scores: { X: 0, O: 0, draw: 0 } };
export function reducer(state: State, action: Action): State {
 if (action.type === "reset") return initialState;
 if (action.type === "new") return { ...initialState, board: Array(9).fill(null), scores: state.scores };
 if (!Number.isInteger(action.index) || action.index < 0 || action.index > 8 || state.board[action.index] || state.winner || state.draw) return state;
 const board = [...state.board]; board[action.index] = state.turn;
 const line = lines.find(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]) ?? null;
 const winner = line ? state.turn : null;
 const draw = !winner && board.every(Boolean);
 const scores = { ...state.scores };
 if (winner) scores[winner]++; else if (draw) scores.draw++;
 return { board, turn: winner || draw ? state.turn : state.turn === "X" ? "O" : "X", winner, draw, line, scores };
}
