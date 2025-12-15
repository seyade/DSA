my_list = [0, 1, 2, 3, 25, 99, 150, 1522]

# O(log n)

def binary_search(target, list):
  N = len(list)
  lo = 0
  hi = N - 1
  
  while lo <= hi:
    middle = round(lo + ((hi - lo) // 2))
    value = list[middle] 
    
    if (value == target):
      print(f"{True}: {target} is in the list")
      return True
    elif (value > target):
      hi = middle - 1
    else:
      lo = middle + 1
  print(f"{False}: {target} is not in the list")
  return False

binary_search(150, my_list)