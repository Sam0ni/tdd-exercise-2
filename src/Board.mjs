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
      goThroughArray(this.currentBlock.height(), this.currentBlock.width(), (h,w) => {
        board[this.currentBlock.row+h][this.currentBlock.col+w] = this.currentBlock.blockAt(h, w);
      })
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
    if (!this.currentBlock) return;
    if (this.checkCollisions()) {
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

  checkCollisions() {
    let allBlocks = this.currentBlock.nonEmptyBlocks();
    for (const block of allBlocks) {
      if ((block[0] + this.currentBlock.row + 1) === this.height || this.board[block[0] + this.currentBlock.row + 1][block[1] + this.currentBlock.col] != ".") {
        return true
      }
    }
    return false
  }

  checkCollisions2(vertical, horizontal) {
    let allBlocks = this.currentBlock.nonEmptyBlocks();
    for (const block of allBlocks) {
      let x = block[1] + this.currentBlock.col + horizontal
      let y = block[0] + this.currentBlock.row + vertical
      if (y === this.height || x === this.width || x < 0) {
        return true
      }
    }
    return false
  }

  checkCollisionToOtherBlocks(vertical, horizontal) {
    let allBlocks = this.currentBlock.nonEmptyBlocks();
    for (const block of allBlocks) {
      let x = block[1] + this.currentBlock.col + horizontal
      let y = block[0] + this.currentBlock.row + vertical
      if (y === this.height || x === this.width || x < 0) {
        return true
      }
    }
    return false
  }

  moveLeft() {
    this.move(0, -1)
  }

  moveRight() {
    this.move(0, 1)
  }

  moveDown() {
    this.move(1, 0)
  }

  move(vertical, horizontal) {
    let allBlocks = this.currentBlock.nonEmptyBlocks();
    if (this.checkCollisions2(vertical, horizontal)) return;
    this.currentBlock.row += vertical;
    this.currentBlock.col += horizontal;
  }

  hasFalling() {
    return this.falling;
  }
}
