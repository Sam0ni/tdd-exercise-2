
import { beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { ShuffleBag } from "../src/ShuffleBag.mjs";
import { Tetromino } from "../src/Tetromino.mjs";

describe("Shuffle bag", () => {
  let values = [1,2,3,4,5];
  let bag;
  beforeEach(() => {
    bag = new ShuffleBag()
    for (let i = 0; i < values.length; ++i) {
        bag.add(values[i], 2);
    }
  });

  test("Shuffle bag contains every value put in it at least once", () => {
    let valuesInBag = [];
    for (let i = 0; i < values.length*4; ++i) {
        valuesInBag.push(bag.Next())
    }
    for (let i = 0; i < values.length; ++i) {
        expect(valuesInBag).to.include(values[i]);
    }
  });

  test("Two equal length runs of shuffle bag are not in same order", () => {
    let valuesInBag = [];
    let valuesInBag2 = [];
    for (let i = 0; i < values.length*2; ++i) {
        valuesInBag.push(bag.Next())
    }

    for (let i = 0; i < values.length*2; ++i) {
        valuesInBag2.push(bag.Next())
    }

    expect(valuesInBag).to.not.deep.equal(valuesInBag2);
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

describe("Shuffle bag with tetrominoes", () => {
  let values = [Tetromino.I_SHAPE, Tetromino.T_SHAPE, Tetromino.J_SHAPE, Tetromino.S_SHAPE, Tetromino.O_SHAPE, Tetromino.L_SHAPE, Tetromino.Z_SHAPE];
  let bag;
  beforeEach(() => {
    bag = new ShuffleBag()
    for (let i = 0; i < values.length; ++i) {
        bag.add(values[i], 3);
    }
  });

  test("Shuffle bag contains every tetromino in it at least once", () => {
    let valuesInBag = [];
    for (let i = 0; i < values.length*4; ++i) {
        valuesInBag.push(bag.Next())
    }
    for (let i = 0; i < values.length; ++i) {
        expect(valuesInBag).to.include(values[i]);
    }
  });

  test("Two equal length runs of shuffle bag are not in same order", () => {
    let valuesInBag = [];
    let valuesInBag2 = [];
    for (let i = 0; i < values.length*3; ++i) {
        valuesInBag.push(bag.Next())
    }

    for (let i = 0; i < values.length*3; ++i) {
        valuesInBag2.push(bag.Next())
    }

    expect(valuesInBag).to.not.deep.equal(valuesInBag2);
  });

  test("Shuffle bag contains every value put in it thrice", () => {
    let valuesInBag = [];
    for (let i = 0; i < values.length*3; ++i) {
        valuesInBag.push(bag.Next())
    }
    for (let i = 0; i < values.length; ++i) {
        expect(valuesInBag.filter(x => x==values[i]).length).to.equal(3);
    }
  });
});