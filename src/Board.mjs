import { replace } from "lodash";

export class SingleBlock {
  block;

  constructor(block) {
    this.block = block
  }

  height() {
    return 1;
  }

  width() {
    return 1;
  }

  blockAt(h, w) {
    return this.block;
  }

  startHeight() {
    return 0;
  }
}


export class BoardPiece {
  tetromino;
  row;
  col;

  constructor(tetromino, row, col) {
    this.tetromino = tetromino;
    this.row = row;
    this.col = col;
  }

  height() {
    return this.tetromino.height()
  }

  width() {
    return this.tetromino.width()
  }

  blockAt(h, w) {
    return this.tetromino.blockAt(h, w)
  }

  rotateRight() {
    return this.tetromino.rotateRight() 
  }

  rotateLeft() {
    return this.tetromino.rotateLeft() 
  }

  nonEmptyBlocks() {
    let blocks = [];
    goThroughArray(this.height(), this.width(), (h, w) => {
      if (this.blockAt(h, w) != ".") {
          blocks.push([h, w])
        }
    })
    return blocks
  }

  startHeight() {
    let blocks = this.nonEmptyBlocks();
    let min = 100;
    for (const block of blocks) {
      min = Math.min(block[0], min);
    }
    return 0-min;
  }
}


function createArrayOfSize(h, w) {
  let newArr = new Array(h)
  for (let height = 0; height < h; ++height) {
    newArr[height] = new Array(w).fill(".")
  }
  return newArr;
}

function goThroughArray(height, width, func) {
  for (let h = 0; h < height; ++h) {
      for (let w = 0; w < width; ++w) {
        func(h, w)
      }
    }
}


export class Board {
  width;
  height;
  currentBlock;
  falling;
  board;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.falling = false;
    this.board = createArrayOfSize(height, width);
  }


  toString() {
    let board = createArrayOfSize(this.height, this.width);
    goThroughArray(this.height, this.width, (h, w) => {
      board[h][w] = this.board[h][w];
    })
    if (this.currentBlock) {
      for (const pos of this.currentBlock.nonEmptyBlocks()) {
      board[pos[0] + this.currentBlock.row][pos[1] + this.currentBlock.col] = this.currentBlock.blockAt(pos[0], pos[1])
      }
    }
    let boardString = "";
    goThroughArray(this.height, this.width, (h,w) => {
      boardString += board[h][w];
      if (w === this.width-1) boardString += "\n";
    })
    return boardString;
  }

  drop(block) {
    if (this.falling) {
      throw new Error("already falling");
    }
    if (typeof block === "string") {
      block = new SingleBlock(block)
    }
    this.falling = true;
    let middle = Math.floor((this.width-block.width())/2)
    this.currentBlock = new BoardPiece(block, 0, middle)
    this.currentBlock.row = this.currentBlock.startHeight()
  }

  tick() {
    if (!this.falling) return;
    if (this.checkBorders(1, 0, this.currentBlock) || this.checkCollisionToOtherBlocks(1, 0, this.currentBlock)) {
      this.finishFalling()
      return;
    }
    this.currentBlock.row += 1;
  }

  finishFalling() {
    for (const pos of this.currentBlock.nonEmptyBlocks()) {
      this.board[pos[0] + this.currentBlock.row][pos[1] + this.currentBlock.col] = this.currentBlock.blockAt(pos[0], pos[1])
    }
    this.falling = false;
    this.currentBlock = null
    this.checkLineClear()
  }

  checkCollisions(shape, vertical, horizontal, check) {
    let allBlocks = shape.nonEmptyBlocks();
    for (const block of allBlocks) {
      if (check(horizontal, vertical, block)) {
        return true
      }
    }
    return false
  }

  checkBorders(vertical, horizontal, shape) {
    return this.checkCollisions(shape, vertical, horizontal, (h, v, block) => {
      let x = block[1] + shape.col + h
      let y = block[0] + shape.row + v
      if (y === this.height || y < 0 || x === this.width || x < 0) {
        return true
      }
      return false
    })
  }

  checkCollisionToOtherBlocks(vertical, horizontal, shape) {
    return this.checkCollisions(shape, vertical, horizontal, (h, v, block) => {
      if (this.board[block[0] + shape.row + v][block[1] + shape.col + h] != ".") {
        return true
      }
      return false
    })
  }

  moveLeft() {
    if (this.currentBlock === null) return;
    this.move(0, -1)
  }

  moveRight() {
    if (this.currentBlock === null) return;
    this.move(0, 1)
  }

  moveDown() {
    if (this.currentBlock === null) return;
    if (!this.move(1, 0)) {
      this.finishFalling()
    }
  }

  move(vertical, horizontal) {
    if (this.checkBorders(vertical, horizontal, this.currentBlock) || this.checkCollisionToOtherBlocks(vertical, horizontal, this.currentBlock)) {
      return false
    };
    this.currentBlock.row += vertical;
    this.currentBlock.col += horizontal;
    return true
  }

  checkRotatingCollisions(rotated) {
    rotated = new BoardPiece(rotated, this.currentBlock.row, this.currentBlock.col)
    let checks = [0, 1, -1]
    for (const check of checks) {
      if (!this.checkBorders(0, check, rotated) && !this.checkCollisionToOtherBlocks(0, check, rotated)) {
        rotated.col += check;
        this.currentBlock = rotated;
      }
    }
  }

  rotateRight() {
    let rotated = this.currentBlock.rotateRight()
    this.checkRotatingCollisions(rotated)
  }

  rotateLeft() {
    let rotated = this.currentBlock.rotateLeft()
    this.checkRotatingCollisions(rotated)
  }

  checkLineClear() {
    let clears = [];
    for (let h = 0; h < this.height; ++h) {
      let clear = true;
      for (let w = 0; w < this.width; ++w) {
        if (this.board[h][w] === ".") {
          clear = false;
          break;
        }
      }
      if (clear) {
        clears.push(h);
      }
    }
    if (clears.length > 0) this.clearLines(clears);
  }

  clearLines(clears) {
    let clearedNumber = clears.length;
    for (const h of clears) {
      let replaceRow = h - clearedNumber;
      let newRow = replaceRow < 0 ? new Array(this.width).fill(".") : this.board[replaceRow];
      this.board[h] = newRow;
      if (replaceRow >=0) {
        this.board[replaceRow] = new Array(this.width).fill(".");
      }
    }
  }

  dropBlocksInAir() {
    let blocks = this.nonEmptyBlocks()
    blocks.reverse()
    for (const block of blocks) {
      let height = block[0];
      let width = block[1];
      while (true) {
        if (((height + 1) < this.height) && this.board[height + 1][width] === ".") {
          height += 1
        } else {
          this.board[height][width] = this.board[block[0]][block[1]]
          this.board[block[0]][block[1]] = "."
          break
        }
      }
    }
  }

  nonEmptyBlocks() {
    let blocks = [];
    goThroughArray(this.height, this.width, (h, w) => {
      if (this.board[h][w] != ".") {
          blocks.push([h, w])
        }
    })
    return blocks
  }

  hasFalling() {
    return this.falling;
  }
}
