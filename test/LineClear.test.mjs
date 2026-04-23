
import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { Board } from "../src/Board.mjs";
import { Tetromino } from "../src/Tetromino.mjs";

function fallToBottom(board) {
  for (let i = 0; i < 10; i++) {
    board.tick();
  }
}

function moveManyTimes(moveFunc, times) {
  for (let i = 0; i < times; i++) {
    moveFunc();
  }
}

describe("Line clear", () => {
  let board;
  beforeEach(() => {
    board = new Board(8, 6);
  });

  test("Single line clears when blocks are aligned properly", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    expect(board.toString()).to.equalShape(
      `........
       ........
       ........
       ........
       ........
       ........`
    );
  });
});

