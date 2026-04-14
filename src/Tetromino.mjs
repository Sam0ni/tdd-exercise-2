import { RotatingShape } from "./RotatingShape.mjs";

export class Tetromino {
    shape;
    currentOrientation;

    static T_SHAPE = Tetromino.fromString(".T.\nTTT\n...")

    static I_SHAPE = Tetromino.fromString(`.....
       .....
       IIII.
       .....
       .....`)

    constructor(shape, currentOrientation) {
        this.shape = shape
        this.currentOrientation = currentOrientation
    }

    toString() {
        return this.shape[this.currentOrientation].toString()
    }

    rotateRight() {
        return new Tetromino(this.shape, (this.currentOrientation + 1 + 4) % 4)
    }

    rotateLeft() {
        return new Tetromino(this.shape, (this.currentOrientation - 1 + 4) % 4)
    }

    static fromString(string) {
        let shape = RotatingShape.fromString(string)
        let orientations = [
            shape,
            shape.rotateRight(),
            shape.rotateRight().rotateRight(),
            shape.rotateLeft()
        ]

        return new Tetromino(orientations, 0)
    }
}