function createBlock(size) {
    let block = [];
    for (let h = 0; h < size; ++h) {
        block[h] = [];
        for (let w = 0; w < size; ++w) {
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

    T_shape() {
        let orientations = [
            this.fromString(`
                ....
                TTT.
                .T..
                ....
                `),
            this.fromString(`
                .T..
                TT..
                .T..
                ....
                `),
            this.fromString(`
                .T..
                TTT.
                ....
                ....
                `),
            this.fromString(`
                .T..
                .TT.
                .T..
                ....
                `)
        ]
        return orientations
    }

    rotateLeft() {
        return this.rotateRight().rotateRight().rotateRight()
    }

    height() {
        return this.#shape.length
    }

    width() {
        return this.#shape[0].length
    }

    blockAt(h, w) {
        return this.#shape[h][w];
    }
}