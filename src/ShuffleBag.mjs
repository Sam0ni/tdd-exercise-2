export class ShuffleBag{
    len;
    bag;
    currentPosition;

    constructor(len) {
        this.len = len
        this.bag = []
        this.currentPosition = -1
    }

    Next() {

    }

    add(val, amount) {
        for (let i = 0; i < amount; ++i) {
            this.bag.push(val);
        }
        currentPosition = this.bag.length - 1;
    }
}