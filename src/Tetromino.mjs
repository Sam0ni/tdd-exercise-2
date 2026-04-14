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
        this.currentOrientation = (currentOrientation + shape.length) % shape.length
    }

    toString() {
        return this.shape[this.currentOrientation].toString()
    }

    rotateRight() {
        return new Tetromino(this.shape, this.currentOrientation + 1)
    }

    rotateLeft() {
        return new Tetromino(this.shape, this.currentOrientation - 1)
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