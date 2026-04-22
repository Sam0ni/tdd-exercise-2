import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { Board } from "../src/Board.mjs";
import { Tetromino } from "../src/Tetromino.mjs";
import { Tetromino2 } from "../src/Tetromino2.mjs";

function moveManyTimes(moveFunc, times) {
  for (let i = 0; i < times; i++) {
    moveFunc();
  }
}

describe("Moving tetrominoes", () => {
  let board;
  beforeEach(() => {
    board = new Board(10, 6);
  });

  test("a falling tetromino can be moved left", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.moveLeft();

    expect(board.toString()).to.equalShape(
      `..TTT.....
       ...T......
       ..........
       ..........
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be moved right", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.moveRight();

    expect(board.toString()).to.equalShape(
      `....TTT...
       .....T....
       ..........
       ..........
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be moved down", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.moveDown();

    expect(board.toString()).to.equalShape(
      `..........
       ...TTT....
       ....T.....
       ..........
       ..........
       ..........`
    );
  });

  test("it cannot be moved left beyond the board", () => {
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)

    expect(board.toString()).to.equalShape(
      `TTT.......
       .T........
       ..........
       ..........
       ..........
       ..........`
    );
  });

  test("it cannot be moved right beyond the board", () => {
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveRight(), 5)

    expect(board.toString()).to.equalShape(
      `.......TTT
       ........T.
       ..........
       ..........
       ..........
       ..........`
    );
  });

  test("it cannot be moved down beyond the board (will stop falling)", () => {
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveDown(), 5)

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ..........
       ...TTT....
       ....T.....`
    );
    expect(board.hasFalling(), "the tetromino should stop moving").to.be.false;
  });

  test("it cannot be moved left through other blocks", () => {
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveRight(), 3)
    moveManyTimes(() => board.moveDown(), 4)
    board.moveLeft()

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ..........
       ...TTTTTT.
       ....T..T..`
    );

    expect(board.hasFalling(), "the tetromino shouldn't stop moving").to.be.true;
  });

  test("it cannot be moved right through other blocks", () => {
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveLeft(), 3)
    moveManyTimes(() => board.moveDown(), 4)
    board.moveRight()

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ..........
       TTTTTT....
       .T..T.....`
    );

    expect(board.hasFalling(), "the tetromino shouldn't stop moving").to.be.true;
  });

  test("it cannot be moved down through other blocks", () => {
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    moveManyTimes(() => board.moveDown(), 3)

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ...TTT....
       ....T.....
       ...TTT....
       ....T.....`
    );

    expect(board.hasFalling(), "the tetromino should stop moving").to.be.false;
  });
});