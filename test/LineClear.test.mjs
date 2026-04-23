
import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { Board } from "../src/Board.mjs";
import { Tetromino } from "../src/Tetromino.mjs";

class dummyScore {

    constructor() {

    }

    update() {

    }
}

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
    board = new Board(8, 6, new dummyScore());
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

  test("Blocks in air drop to the bottom when line clears", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)
    
    board.drop(Tetromino.T_SHAPE);
    board.moveRight()
    board.moveRight()
    board.tick()
    board.rotateRight()
    board.rotateRight()
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    expect(board.toString()).to.equalShape(
      `........
       ........
       ........
       .......I
       .......I
       .....T.I`
    );
  });

  test("Blocks in air drop appropriate amount when line clears", () => {
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)
    
    board.drop(Tetromino.T_SHAPE);
    board.moveRight()
    board.moveRight()
    board.tick()
    board.rotateRight()
    board.rotateRight()
    fallToBottom(board)

    board.drop(Tetromino.L_SHAPE);
    board.tick()
    board.rotateRight()
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)

    expect(board.toString()).to.equalShape(
      `........
       ........
       ........
       ........
       ......LL
       .....T.L`
    );
  });

  test("Two lines clear when blocks are aligned properly", () => {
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
    

    expect(board.toString()).to.equalShape(
      `........
       ........
       ........
       ........
       ....IIII
       ....IIII`
    );
  });

  test("Three lines clear when blocks are aligned properly", () => {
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
    

    expect(board.toString()).to.equalShape(
      `........
       ........
       ........
       ........
       ........
       ....IIII`
    );
  });

  test("Four lines clear when blocks are aligned properly", () => {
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
    

    expect(board.toString()).to.equalShape(
      `........
       ........
       ........
       ........
       ........
       ........`
    );
  });

  test("Line doesn't clear if block is missing from the middle", () => {
    board = new Board(9, 6);
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 4)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)
    

    expect(board.toString()).to.equalShape(
      `.........
       .........
       .........
       .........
       .........
       IIII.IIII`
    );
  });

  test("Line doesn't clear if block is missing from the left", () => {
    board = new Board(9, 6);
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 1)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveRight(), 4)
    fallToBottom(board)
    

    expect(board.toString()).to.equalShape(
      `.........
       .........
       .........
       .........
       .........
       .IIIIIIII`
    );
  });

  test("Line doesn't clear if block is missing from the right", () => {
    board = new Board(9, 6);
    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveLeft(), 2)
    fallToBottom(board)

    board.drop(Tetromino.I_SHAPE);
    moveManyTimes(() => board.moveRight(), 2)
    fallToBottom(board)
    

    expect(board.toString()).to.equalShape(
      `.........
       .........
       .........
       .........
       .........
       IIIIIIII.`
    );
  });

  test("Line doesn't clear under a line clear", () => {
    board = new Board(6, 6, new dummyScore());
    board.drop(Tetromino.T_SHAPE);
    moveManyTimes(() => board.moveLeft(), 2)
    fallToBottom(board)

    board.drop(Tetromino.T_SHAPE);
    moveManyTimes(() => board.moveRight(), 2)
    fallToBottom(board)
    

    expect(board.toString()).to.equalShape(
      `......
       ......
       ......
       ......
       ......
       .T..T.`
    );
  });
});