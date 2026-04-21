import { RotatingShape } from "./RotatingShape2.mjs";

export class Tetromino2 {
    orientations;
    currentOrientation;

    static T_SHAPE = Tetromino2(RotatingShape.T_shape(), 0)

    static I_SHAPE = Tetromino2.fromString(RotatingShape.I_shape(), 0)

    static O_SHAPE = Tetromino2.fromString(RotatingShape.O_shape(), 0)

    static L_SHAPE = Tetromino2.fromString(RotatingShape.L_shape(), 0)

    static J_SHAPE = Tetromino2.fromString(RotatingShape.J_shape(), 0)

    static S_SHAPE = Tetromino2.fromString(RotatingShape.S_shape(), 0)

    static Z_SHAPE = Tetromino2.fromString(RotatingShape.Z_shape(), 0)

    constructor(orientations, currentOrientation) {
        this.orientations = orientations
        this.currentOrientation = (currentOrientation + orientations.length) % orientations.length
    }

    toString() {
        return this.orientations[this.currentOrientation].toString()
    }

    rotateRight() {
        return new Tetromino2(this.orientations, this.currentOrientation + 1)
    }

    rotateLeft() {
        return new Tetromino2(this.orientations, this.currentOrientation - 1)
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

    static fromString(string, currentOrientation, numberOfOrientations) {
        let shape = RotatingShape.fromString(string)
        let orientations = [
            shape,
            shape.rotateRight(),
            shape.rotateRight().rotateRight(),
            shape.rotateLeft()
        ].slice(0, numberOfOrientations)

        return new Tetromino2(orientations, currentOrientation)
    }
}