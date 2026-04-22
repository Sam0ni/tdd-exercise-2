import { RotatingShape } from "./RotatingShape2.mjs";

export class Tetromino {
    orientations;
    currentOrientation;

    static T_SHAPE = new Tetromino(RotatingShape.T_shape(), 0)

    static I_SHAPE = new Tetromino(RotatingShape.I_shape(), 0)

    static O_SHAPE = new Tetromino(RotatingShape.O_shape(), 0)

    static L_SHAPE = new Tetromino(RotatingShape.L_shape(), 0)

    static J_SHAPE = new Tetromino(RotatingShape.J_shape(), 0)

    static S_SHAPE = new Tetromino(RotatingShape.S_shape(), 0)

    static Z_SHAPE = new Tetromino(RotatingShape.Z_shape(), 0)

    constructor(orientations, currentOrientation) {
        this.orientations = orientations
        this.currentOrientation = (currentOrientation + orientations.length) % orientations.length
    }

    toString() {
        return this.orientations[this.currentOrientation].toString()
    }

    rotateRight() {
        return new Tetromino(this.orientations, this.currentOrientation + 1)
    }

    rotateLeft() {
        return new Tetromino(this.orientations, this.currentOrientation - 1)
    }

    height() {
        return this.orientations[this.currentOrientation].height()
    }

    width() {
        return this.orientations[this.currentOrientation].width()
    }

    blockAt(h, w) {
        return this.orientations[this.currentOrientation].blockAt(h, w)
    }
}