export class Board {
  width;
  height;

  constructor(width, height) {
    this.width = width;
    this.height = height;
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
}
