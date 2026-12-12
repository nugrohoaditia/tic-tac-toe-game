import { test } from "node:test";
import assert from "node:assert/strict";
import { initialState, reducer } from "../lib/game.ts";
const play = (moves: number[]) => moves.reduce((state, index) => reducer(state, { type: "move", index }), initialState);
test("all eight winning lines are detected", () => {
 const cases = [[0,3,1,4,2],[3,0,4,1,5],[6,0,7,1,8],[0,1,3,2,6],[1,0,4,2,7],[2,0,5,1,8],[0,1,4,2,8],[2,0,4,1,6]];
 for (const moves of cases) { const state = play(moves); assert.equal(state.winner, "X"); assert.equal(state.scores.X, 1); }
});
test("rejects occupied, invalid, and post-game moves", () => {
 const state = play([0]); for (const index of [0,-1,9,1.5,NaN]) assert.equal(reducer(state,{type:"move",index}),state);
 const won = play([0,3,1,4,2]); assert.equal(reducer(won,{type:"move",index:8}),won); assert.equal(won.scores.X,1);
});
test("draw and resets preserve the correct score", () => {
 const drawn = play([0,1,2,4,3,5,7,6,8]); assert.equal(drawn.draw,true); assert.equal(drawn.scores.draw,1); assert.equal(reducer(drawn,{type:"move",index:0}),drawn);
 const next = reducer(drawn,{type:"new"}); assert.equal(next.scores.draw,1); assert.equal(next.turn,"X"); assert.ok(next.board.every(x=>x===null));
 assert.deepEqual(reducer(next,{type:"reset"}),initialState);
});
test("player O can win and score once", () => { const state = play([0,3,1,4,8,5]); assert.equal(state.winner,"O"); assert.equal(state.scores.O,1); });
