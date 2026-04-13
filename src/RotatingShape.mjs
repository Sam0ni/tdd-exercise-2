export class RotatingShape {
    shape;

    constructor(shape) {
        this.shape = shape
    }

    static fromString(shape) {
        return new RotatingShape(shape.replaceAll(" ", '') + "\n")
    }

    toString() {
        return this.shape;
    }
}