
import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { ShuffleBag } from "../src/ShuffleBag.mjs";

describe("Shuffle bag", () => {
  let values = [1,2,3,4,5];
  let bag;
  beforeEach(() => {
    bag = new ShuffleBag()
    for (let i = 0; i < values.length; ++i) {
        bag.add(values[i], 2);
    }
  });

  test("Shuffle bag contains every value put in it twice", () => {
    let valuesInBag = [];
    for (let i = 0; i < values.length*2; ++i) {
        valuesInBag.push(bag.Next())
    }
    for (let i = 0; i < values.length; ++i) {
        expect(valuesInBag.filter(x => x==values[i]).length).to.equal(2);
    }
  });
});

