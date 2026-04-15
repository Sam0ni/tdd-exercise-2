export class SingleBlock {
  block;
  row;
  col;

  constructor(block, row, col) {
    this.block = block;
    this.row = row;
    this.col = col;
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
    for (let h = 0; h < this.height(); ++h) {
      for (let w = 0; w < this.width(); ++w) {
        if (this.blockAt(h, w) != ".") {
          blocks.push([h, w])
        }
      }
    }
    return blocks
  }
}



export class Board {
  width;
  height;
  currentBlock;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.currentFallingHeight = 0;
    this.falling = false;
    this.board = [];
    for (let h = 0; h < this.height; ++h) {
      this.board[h] = []
      for (let w = 0; w < this.width; ++w) {
        this.board[h][w] = "."
      }
    }
  }

  toString() {
    let board = "";
    for (let h = 0; h < this.height; ++h) {
      for (let w = 0; w < this.width; ++w) {
        board += this.board[h][w];
      }
      board += "\n";
    }
    return board;
  }

  toString2() {
    let board = [];
    for (let h = 0; h < this.height; ++h) {
      board[h] = []
      for (let w = 0; w < this.width; ++w) {
        board[h][w] = this.board[h][w];
      }
    }
    for (let h = 0; h < this.currentBlock.height(); ++h) {
      for (let w = 0; w < this.currentBlock.width(); ++w) {
        board[this.currentBlock.row+h][this.currentBlock.col+w] = this.currentBlock.blockAt(h, w);
      }
    }
    let boardString = "";
    for (let h = 0; h < this.height; ++h) {
      for (let w = 0; w < this.width; ++w) {
        boardString += board[h][w];
      }
      boardString += "\n";
    }
    return boardString;
  }

  drop(block) {
    if (this.falling) {
      throw new Error("already falling");
    }
    this.currentFallingHeight = 0;
    this.falling = true;
    let middle = Math.floor(this.width/2);
    if (typeof block === "string") {
      this.board[0][middle] = block
      this.currentBlock = new SingleBlock(block, 0, middle)
    } else {
      let currentBlockMiddle = Math.floor(block.width()/2);
      this.currentBlock = new BoardPiece(block, 0, middle-1-currentBlockMiddle)
      middle -= 1
      for (let h = 0; h < this.currentBlock.height(); ++h) {
        for (let w = middle-currentBlockMiddle; w < middle-currentBlockMiddle+this.currentBlock.width(); ++w) {
          this.board[h][w] = this.currentBlock.blockAt(h, w+currentBlockMiddle-middle)
        }
      }
    }
  }

  tick() {
    let middle = Math.floor(this.width/2);
    if (this.currentFallingHeight + 1 == this.height || this.board[this.currentFallingHeight + 1][middle] != ".") {
      this.falling = false;
      return;
    }
    let fallingBlock = this.board[this.currentFallingHeight][middle];
    this.board[this.currentFallingHeight + 1][middle] = fallingBlock;
    this.board[this.currentFallingHeight][middle] = ".";
    this.currentFallingHeight += 1;
  }

  hasFalling() {
    return this.falling;
  }
}
