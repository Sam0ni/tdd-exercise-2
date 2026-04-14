

export class Tetromino {
    shape;

    static T_SHAPE = new Tetromino(".T.\nTTT\n...\n")

    constructor(shape) {
        this.shape = shape
    }

    toString() {
        return this.shape
    }
}