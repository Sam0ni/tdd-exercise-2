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

    constructor(shape) {
        this.shape = shape
    }

    toString() {
        return this.shape.toString()
    }

    rotateRight() {
        return new Tetromino(this.shape.rotateRight())
    }

    rotateLeft() {
        return new Tetromino(this.shape.rotateLeft())
    }

    static fromString(string) {
        let shape = RotatingShape.fromString(string)
        let orientations = [
            shape,
            shape.rotateRight(),
            shape.rotateRight().rotateRight(),
            shape.rotateLeft()
        ]

        return new Tetromino(shape, 0)
    }
}