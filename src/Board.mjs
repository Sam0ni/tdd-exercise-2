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
  }

  tick() {
    if (!this.falling) return;
    if (this.checkBorders(1, 0) || this.checkCollisionToOtherBlocks(1, 0)) {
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
  }

  checkCollisions(shape, vertical, horizontal, check) {
    let allBlocks = this.currentBlock.nonEmptyBlocks();
    for (const block of allBlocks) {
      if (check(horizontal, vertical, block)) {
        return true
      }
    }
    return false
  }

  checkBorders(vertical, horizontal) {
    return this.checkCollisions(this.currentBlock, vertical, horizontal, (h, v, block) => {
      let x = block[1] + this.currentBlock.col + h
      let y = block[0] + this.currentBlock.row + v
      if (y === this.height || x === this.width || x < 0) {
        return true
      }
      return false
    })
  }

  checkCollisionToOtherBlocks(vertical, horizontal) {
    return this.checkCollisions(this.currentBlock, vertical, horizontal, (h, v, block) => {
      if (this.board[block[0] + this.currentBlock.row + v][block[1] + this.currentBlock.col + h] != ".") {
        return true
      }
      return false
    })
  }

  moveLeft() {
    this.move(0, -1)
  }

  moveRight() {
    this.move(0, 1)
  }

  moveDown() {
    if (this.currentBlock === null) return;
    if (!this.move(1, 0)) {
      this.finishFalling()
    }
  }

  move(vertical, horizontal) {
    if (this.checkBorders(vertical, horizontal) || this.checkCollisionToOtherBlocks(vertical, horizontal)) {
      return false
    };
    this.currentBlock.row += vertical;
    this.currentBlock.col += horizontal;
    return true
  }

  checkRotatingCollisions(rotated) {
    let allBlocks = rotated.nonEmptyBlocks();
    for (const block of allBlocks) {
      if (this.board[block[0] + this.currentBlock.row][block[1] + this.currentBlock.col] != ".") {
        return true
      }
    }
    return false
  }

  rotateRight() {
    let rotated = this.currentBlock.rotateRight()
    rotated = new BoardPiece(rotated, this.currentBlock.row, this.currentBlock.col)
    if (!this.checkRotatingCollisions(rotated)) {
      this.currentBlock = rotated
    }
  }

  rotateLeft() {
    let rotated = this.currentBlock.rotateLeft()
    rotated = new BoardPiece(rotated, this.currentBlock.row, this.currentBlock.col)
    if (!this.checkRotatingCollisions(rotated)) {
      this.currentBlock = rotated
    }
  }

  hasFalling() {
    return this.falling;
  }
}
