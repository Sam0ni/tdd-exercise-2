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
        let newShape = [[],[],[]]
        
        return new RotatingShape(newShape)
    }
}