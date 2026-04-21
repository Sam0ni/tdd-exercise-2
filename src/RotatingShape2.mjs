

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

    static T_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                TTT.
                .T..
                ....
                `),
            RotatingShape.fromString(`.T..
                TT..
                .T..
                ....
                `),
            RotatingShape.fromString(`.T..
                TTT.
                ....
                ....
                `),
            RotatingShape.fromString(`.T..
                .TT.
                .T..
                ....
                `)
        ]
        console.log(orientations[0].toString())
        return orientations
    }

    static I_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                IIII
                ....
                ....
                `),
            RotatingShape.fromString(`..I.
                ..I.
                ..I.
                ..I.
                `)
        ]
        return orientations
    }

    static O_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                .OO.
                .OO.
                ....
                `)
        ]
        return orientations
    }

    static S_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                .SS.
                SS..
                ....
                `),
            RotatingShape.fromString(`S...
                SS..
                .S..
                ....
                `),
        ]
        return orientations
    }

    static Z_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                ZZ..
                .ZZ.
                ....
                `),
            RotatingShape.fromString(`..Z.
                .ZZ.
                .Z..
                ....
                `),
        ]
        return orientations
    }

    static L_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                LLL.
                L...
                ....
                `),
            RotatingShape.fromString(`LL..
                .L..
                .L..
                ....
                `),
            RotatingShape.fromString(`....
                ..L.
                LLL.
                ....
                `),
            RotatingShape.fromString(`.L..
                .L..
                .LL.
                ....
                `)
        ]
        return orientations
    }

    static J_shape() {
        let orientations = [
            RotatingShape.fromString(`....
                JJJ.
                ..J.
                ....
                `),
            RotatingShape.fromString(`.J..
                .J..
                JJ..
                ....
                `),
            RotatingShape.fromString(`....
                J...
                JJJ.
                ....
                `),
            RotatingShape.fromString(`.JJ.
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