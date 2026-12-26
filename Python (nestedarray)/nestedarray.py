# numbers = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
# print("First row:", numbers[0]) # Row 0 uthna hai
# print("Row 1, column 2:", numbers[1][2]) # Row 1, col 2 = 6
# numbers[0][0] = 10 # Pehle update (1 -> 10)
# print("After change:", numbers[0])
# total = 0
# print("All values:")
# for row in numbers: # Bahar: row
#     for n in row: print(n); total += n # Andar: value + sum
# print(f"Sum: {total}")


numbers = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
]

# 1. First row aur row 1, column 2
print("First row:", numbers[0])
print("Row 1, column 2:", numbers[1][2])  # 6

# 2. First row ka first element update karke print
numbers[0][0] = 10
print("After change:", numbers[0])

# 3. Nested loop se har value print + sum accumulate
print("All values:")
total = 0

for row in numbers:
    for val in row:
        print(val)
        total += val

print(f"Sum: {total}")
