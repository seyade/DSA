import two_crystal_balls from "../TwoCrystalBalls";

describe("DSA: Two Crystal Balls", () => {
  test("breaks", () => {
    let idx = Math.floor(Math.random() * 100);
    const arr = new Array(100).fill(false);

    for (let i = idx; i < 100; ++i) {
      arr[i] = true;
    }

    expect(two_crystal_balls(arr)).toEqual(idx);
  });
});
