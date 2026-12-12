import random

arr = [random.randint(1, 100) for _ in range(10)]
print("Before:", arr)

i, j = 1, 3
arr[i], arr[j] = arr[j], arr[i]
print("After:", arr)