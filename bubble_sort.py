"""
冒泡排序 (Bubble Sort)
重复遍历列表，比较相邻元素并交换位置，直到列表有序。
"""


def bubble_sort(arr):
    """
    冒泡排序：原地排序，升序。
    
    Args:
        arr: 待排序的列表
        
    Returns:
        排序后的列表（原地修改，也返回引用）
    """
    n = len(arr)
    for i in range(n):
        # 标记本轮是否发生交换，用于提前结束
        swapped = False
        for j in range(0, n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr


if __name__ == "__main__":
    # 示例
    data = [64, 34, 25, 12, 22, 11, 90]
    print("排序前:", data)
    bubble_sort(data)
    print("排序后:", data)


