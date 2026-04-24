export class ShuffleBag{
    bag;
    currentPosition;
    currentItem

    constructor() {
        this.bag = []
        this.currentPosition = -1
    }

    Next() {
        if (this.currentPosition < 1) {
            this.currentPosition = this.bag.length - 1;
            this.currentItem = this.bag[0];

            return this.currentItem;
        }

        let pos = Math.floor(Math.random() * (this.currentPosition + 1))
        
        this.currentItem = this.bag[pos];
        this.bag[pos] = this.bag[this.currentPosition];
        this.bag[this.currentPosition] = this.currentItem;
        this.currentPosition -= 1;

        return this.currentItem;
    }

    add(val, amount) {
        for (let i = 0; i < amount; ++i) {
            this.bag.push(val);
        }
        this.currentPosition = this.bag.length - 1;
    }
}