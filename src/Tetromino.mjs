import { RotatingShape } from "./RotatingShape.mjs";

export class Tetromino {
    shape;
    currentOrientation;

    static T_SHAPE = Tetromino.fromString(".T.\nTTT\n...", 0, 4)

    static I_SHAPE = Tetromino.fromString(`.....
       .....
       IIII.
       .....
       .....`, 0, 2)

    constructor(shape, currentOrientation) {
        this.shape = shape
        this.currentOrientation = currentOrientation
    }

    toString() {
        return this.shape[this.currentOrientation].toString()
    }

    rotateRight() {
        return new Tetromino(this.shape, (this.currentOrientation + 1 + this.shape.length) % this.shape.length)
    }

    rotateLeft() {
        return new Tetromino(this.shape, (this.currentOrientation - 1 + this.shape.length) % this.shape.length)
    }

    static fromString(string, currentOrientation, numberOfOrientations) {
        let shape = RotatingShape.fromString(string)
        let orientations = [
            shape,
            shape.rotateRight(),
            shape.rotateRight().rotateRight(),
            shape.rotateLeft()
        ].slice(0, numberOfOrientations)

        return new Tetromino(orientations, currentOrientation)
    }
}