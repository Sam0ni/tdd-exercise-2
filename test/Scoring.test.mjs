
import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { Board } from "../src/Board.mjs";
import { Tetromino } from "../src/Tetromino.mjs";
import { ScoreKeeper } from "../src/ScoreKeeper.mjs";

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

describe("Scoring", () => {
  let board;
  let scoring;
  beforeEach(() => {
    scoring = new ScoreKeeper()
    board = new Board(8, 6, scoring);
  });

  test("Single line clear gives 40 points at level 0", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    expect(scoring.getScore()).to.equal(40);
  });

  test("Double line clear gives 100 points at level 0", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)
    
    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 3)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 2)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 1)
    fallToBottom(board)

    expect(scoring.getScore()).to.equal(100);
  });

  test("Triple line clear gives 300 points at level 0", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)
    
    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 3)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 2)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 1)
    fallToBottom(board)

    expect(scoring.getScore()).to.equal(300);
  });

  test("Quadruple line clear gives 1200 points at level 0", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)
    
    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 3)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 2)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 1)
    fallToBottom(board)

    expect(scoring.getScore()).to.equal(1200);
  });

  test("A non-lineclear doesn't give any points", () => {
      board = new Board(9, 6, scoring);
      board.drop(Tetromino.I_SHAPE);
      moveManyTimes(() => board.moveLeft(), 4)
      fallToBottom(board)
  
      board.drop(Tetromino.I_SHAPE);
      moveManyTimes(() => board.moveRight(), 4)
      fallToBottom(board)
      
  
      expect(scoring.getScore()).to.equal(0);
    });

  test("Score updates only for lines cleared, not the incomplete ones under it", () => {
      board = new Board(6, 6, scoring);
      board.drop(Tetromino.T_SHAPE);
      moveManyTimes(() => board.moveLeft(), 2)
      fallToBottom(board)
  
      board.drop(Tetromino.T_SHAPE);
      moveManyTimes(() => board.moveRight(), 2)
      fallToBottom(board)
      
  
      expect(scoring.getScore()).to.equal(40);
    });
});

describe("ScoreKeeper", () => {
  let scoring;
  beforeEach(() => {
    scoring = new ScoreKeeper()
  });

  test("Single line clear gives 40 points more per level (120 at level 2)", () => {
    scoring.update(2, 1)

    expect(scoring.getScore()).to.equal(120);
  });

  test("Double line clear gives 100 points more per level (900 at level 8)", () => {
    scoring.update(8, 2)

    expect(scoring.getScore()).to.equal(900);
  });

  test("Triple line clear gives 300 points more per level (1200 at level 3)", () => {
    scoring.update(3, 3)

    expect(scoring.getScore()).to.equal(1200);
  });

  test("Quadruple line clear gives 1200 points more per level (12000 at level 9)", () => {
    scoring.update(9, 4)

    expect(scoring.getScore()).to.equal(12000);
  });
});