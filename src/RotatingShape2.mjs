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

    I_shape() {
        let orientations = [
            this.fromString(`
                ....
                IIII
                ....
                ....
                `),
            this.fromString(`
                ..I.
                ..I.
                ..I.
                ..I.
                `)
        ]
        return orientations
    }

    O_shape() {
        let orientations = [
            this.fromString(`
                ....
                .OO.
                .OO.
                ....
                `)
        ]
        return orientations
    }

    S_shape() {
        let orientations = [
            this.fromString(`
                ....
                .SS.
                SS..
                ....
                `),
            this.fromString(`
                S...
                SS..
                .S..
                ....
                `),
        ]
        return orientations
    }

    Z_shape() {
        let orientations = [
            this.fromString(`
                ....
                ZZ..
                .ZZ.
                ....
                `),
            this.fromString(`
                ..Z.
                .ZZ.
                .Z..
                ....
                `),
        ]
        return orientations
    }

    L_shape() {
        let orientations = [
            this.fromString(`
                ....
                LLL.
                L...
                ....
                `),
            this.fromString(`
                LL..
                .L..
                .L..
                ....
                `),
            this.fromString(`
                ....
                ..L.
                LLL.
                ....
                `),
            this.fromString(`
                .L..
                .L..
                .LL.
                ....
                `)
        ]
        return orientations
    }

    J_shape() {
        let orientations = [
            this.fromString(`
                ....
                JJJ.
                ..J.
                ....
                `),
            this.fromString(`
                .J..
                .J..
                JJ..
                ....
                `),
            this.fromString(`
                ....
                J...
                JJJ.
                ....
                `),
            this.fromString(`
                .JJ.
                .J..
                .J..
                ....
                `)
        ]
        return orientations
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