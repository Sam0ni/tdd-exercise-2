

export class Tetromino {
    shape;

    constructor(shape) {
        this.shape = shape
    }
    toString() {
        let shapeString = ""
        for (let h = 0; h < this.shape.length; ++h) {
            for (let w = 0; w < this.shape[0].length; ++w) {
                shapeString += this.shape[h][w];
            }
            shapeString += "\n";
        }
        return shapeString;
    }
}