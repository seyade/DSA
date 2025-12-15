# O(n^2)

my_list = [0, 1, 99, 25, 3, 150];
L = len(my_list)

def bubble_sort(list):
  for i in list:
    for j in range(L - 1 - i):
      if list[j] > list[j + 1]:
        temp = list[j]
        list[j], list[j + 1] = list[j + 1], temp
  print(list)

bubble_sort(my_list)