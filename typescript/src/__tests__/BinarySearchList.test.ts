import binary_search from "../BinarySearchList";

const arr = [0, 1, 2, 3, 25, 99, 150, 1522];

describe("DSA: Binary Search", () => {
  test("found number 150", () => {
    expect(binary_search(arr, 150)).toBeTruthy();
  });

  test("number 500 not found", () => {
    expect(binary_search(arr, 500)).toBeFalsy();
  });
});
