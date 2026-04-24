
import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";

describe("Shuffle bag", () => {
  let values = [1,2,3,4,5,1,2,3,4,5];
  let distinctValues = [1,2,3,4,5];
  let bag;
  beforeEach(() => {
    bag = ShuffleBag(values.length)
    for (let i = 0; i < values.length; ++i) {
        bag.add(values[i]);
    }
  });

  test("Shuffle bag contains every value put in it", () => {
    let valuesInBag = [];
    for (let i = 0; i < values.length; ++i) {
        valuesInBag.push(bag.Next())
    }
    for (let i = 0; i < distinctValues.length; ++i) {
        expect(valuesInBag.filter(x => x==distinctValues[i]).length).to.equal(2);
    }
  });
});

