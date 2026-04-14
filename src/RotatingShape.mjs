function createBlock(width, height) {
    let block = [];
    for (let h = 0; h < height; ++h) {
        block[h] = [];
        for (let w = 0; w < width; ++w) {
            block[h][w] = ".";
        }
    }
    return block
}




export class RotatingShape {
    #shape;

    constructor(shape) {
        this.#shape = shape
    }

    static fromString(shape) {
        return new RotatingShape(shape.replaceAll(" ", '').split("\n").map((row) => row.split("")))
    }

    toString() {
        let shapeString = ""
        for (let h = 0; h < this.#shape.length; ++h) {
            for (let w = 0; w < this.#shape[0].length; ++w) {
                shapeString += this.#shape[h][w];
            }
            shapeString += "\n";
        }
        return shapeString;
    }

    rotateRight() {
        let newShape = createBlock(this.#shape[0].length, this.#shape.length)
        for (let w = this.#shape[0].length - 1; w >= 0; --w) {
            for (let h = 0; h < this.#shape.length; ++h) {
                newShape[h][w] = this.#shape[this.#shape.length - 1 - w][h]
            }
        }
        return new RotatingShape(newShape)
    }

    rotateLeft() {
        return this.rotateRight().rotateRight().rotateRight()
    }
}