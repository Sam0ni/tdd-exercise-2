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
    shape;

    constructor(shape) {
        this.shape = shape
    }

    static fromString(shape) {
        return new RotatingShape(shape.replaceAll(" ", '').split("\n").map((row) => row.split("")))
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

    rotateRight() {
        let newShape = createBlock(this.shape[0].length, this.shape.length)
        newShape[0][2] = this.shape[0][0]
        newShape[1][2] = this.shape[0][1]
        newShape[2][2] = this.shape[0][2]
        newShape[2][1] = this.shape[1][2]
        newShape[2][0] = this.shape[2][2]
        newShape[1][0] = this.shape[2][1]
        newShape[0][0] = this.shape[2][0]
        newShape[0][1] = this.shape[1][0]

        newShape[1][1] = this.shape[1][1]
        return new RotatingShape(newShape)
    }
}