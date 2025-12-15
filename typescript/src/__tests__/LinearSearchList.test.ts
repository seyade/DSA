import linear_search from "../LinearSearchList";

const arr = [0, 1, 2, 3, 25, 99, 150, 1522];

describe("DSA: Linear Search", () => {
  test("found number 25", () => {
    expect(linear_search(arr, 25)).toBeTruthy();
  });

  test("number 350 not found", () => {
    expect(linear_search(arr, 350)).toBeFalsy();
  });
});
