import bubble_sort from "../BubbleSort";

test("Buble Sort", () => {
  const arr = [0, 1, 99, 25, 3, 150];

  debugger;
  bubble_sort(arr);
  expect(arr).toEqual([0, 1, 3, 25, 99, 150]);
});
