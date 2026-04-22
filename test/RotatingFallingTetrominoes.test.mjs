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

describe("Rotating falling tetrominoes", () => {
  let board;
  beforeEach(() => {
    board = new Board(10, 6);
  });

  test("a falling tetromino can be rotated right", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()

    expect(board.toString()).to.equalShape(
      `....T.....
       ...TT.....
       ....T.....
       ..........
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be rotated left", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()

    expect(board.toString()).to.equalShape(
      `....T.....
       ....TT....
       ....T.....
       ..........
       ..........
       ..........`
    );
  });

  test("a falling tetromino cannot be rotated left if no room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    board.moveLeft()
    moveManyTimes(() => board.moveDown(), 4)

    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    board.moveRight()
    board.moveRight()
    moveManyTimes(() => board.moveDown(), 4)

    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateLeft()


    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ...TT.T...
       ..TTTTTT..
       ...TT.T...`
    );
  });

  test("a falling tetromino cannot be rotated right if no room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    board.moveLeft()
    moveManyTimes(() => board.moveDown(), 4)

    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    board.moveRight()
    board.moveRight()
    moveManyTimes(() => board.moveDown(), 4)

    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateRight()


    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ...TT.T...
       ..TTTTTT..
       ...TT.T...`
    );
  });

  test("a falling tetromino cannot be rotated at bottom if no room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    board.rotateLeft()
    moveManyTimes(() => board.moveDown(), 4)
    board.rotateLeft()

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ..........
       ....T.....
       ...TTT....`
    );
  });

  test("a falling tetromino can be rotated at bottom if room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateLeft()
    board.rotateLeft()

    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ....T.....
       ....TT....
       ....T.....`
    );
  });

  test("a falling tetromino can be wallkicked from right if room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 5)
    board.rotateRight()

    expect(board.toString()).to.equalShape(
      `........T.
       .......TTT
       ..........
       ..........
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be wallkicked from left if room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveLeft(), 5)
    board.rotateLeft()

    expect(board.toString()).to.equalShape(
      `.T........
       TTT.......
       ..........
       ..........
       ..........
       ..........`
    );
  });

  test("a falling tetromino can be wallkicked right from another block if room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveLeft(), 5)
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveLeft(), 2)
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateLeft()


    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       .T.T......
       TTTTT.....
       .T........`
    );
  });

  test("a falling tetromino can be wallkicked left from another block if room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveRight(), 5)
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 3)
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateRight()


    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ......T.T.
       .....TTTTT
       ........T.`
    );
  });

  test("a falling tetromino cannot be wallkicked left if no room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveRight(), 2)
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 5)
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateRight()


    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       ......T..T
       ......TTTT
       ......T..T`
    );
  });

  test("a falling tetromino cannot be wallkicked right if no room", () => {
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveLeft(), 1)
    moveManyTimes(() => board.moveDown(), 5)
    board.drop(Tetromino2.T_SHAPE);
    board.tick()
    board.rotateLeft()
    moveManyTimes(() => board.moveLeft(), 5)
    moveManyTimes(() => board.moveDown(), 3)
    board.rotateLeft()


    expect(board.toString()).to.equalShape(
      `..........
       ..........
       ..........
       T..T......
       TTTT......
       T..T......`
    );
  });
});