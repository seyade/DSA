my_list = [0, 1, 2, 3, 25, 99, 150, 1522];

def linear_search(target, list):
  for i in list:
    if i == target:
      print(f"{target} is found: {True}")
      return True
  print(f"{target} is not found: {False}")
  return False
      
linear_search(99, my_list)

