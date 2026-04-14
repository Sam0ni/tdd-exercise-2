import { RotatingShape } from "./RotatingShape.mjs";

export class Tetromino {
    orientations;
    currentOrientation;

    static T_SHAPE = Tetromino.fromString(".T.\nTTT\n...", 0, 4)

    static I_SHAPE = Tetromino.fromString(`.....
       .....
       IIII.
       .....
       .....`, 0, 2)

    static O_SHAPE = Tetromino.fromString(`.OO
       .OO
       ...`, 0, 1)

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