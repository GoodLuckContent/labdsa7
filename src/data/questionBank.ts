export interface MCQQuestion {
  id: string;
  type: "mcq";
  question: string;
  options: string[];
  answer: string; // The exact option text that is correct
}

export interface TFQuestion {
  id: string;
  type: "tf";
  question: string;
  answer: boolean; // true or false
}

export interface FIBQuestion {
  id: string;
  type: "fib";
  question: string;
  answer: string; // The correct term
}

export type Question = MCQQuestion | TFQuestion | FIBQuestion;

export const mcqQuestions: MCQQuestion[] = [
  {
    id: "mcq_1",
    type: "mcq",
    question: "What is the third step of Radix Sort?",
    options: [
      "consider the least significant digit of each number in the list which is to be sorted",
      "consider the average value of all numbers in the list",
      "consider the most significant digit of each number in the list"
    ],
    answer: "consider the least significant digit of each number in the list which is to be sorted"
  },
  {
    id: "mcq_2",
    type: "mcq",
    question: "How does countSort copy the sorted output back into arr?",
    options: [
      "for i = n - 1 to 0 do: arr[i] = output[i]",
      "for i = 1 to n - 1 do: arr[i] = output[i]",
      "for i = 0 to n - 1 do: arr[i] = output[i]"
    ],
    answer: "for i = 0 to n - 1 do: arr[i] = output[i]"
  },
  {
    id: "mcq_3",
    type: "mcq",
    question: "How does Quick Sort process the input array?",
    options: [
      "it divides the array based on its length only, ignoring pivot values",
      "it merges all partitions before performing any sorting",
      "it divides input arrays in two partitions, calls itself for the two partitions recursively, and performs in-place sorting while doing so"
    ],
    answer: "it divides input arrays in two partitions, calls itself for the two partitions recursively, and performs in-place sorting while doing so"
  },
  {
    id: "mcq_4",
    type: "mcq",
    question: "In the context of Quick Sort, what is the left pointer loop in the lab's partitionFunc pseudocode?",
    options: [
      "if A[++leftPointer] < pivot then break",
      "while A[++leftPointer] > pivot do // do-nothing",
      "while A[++leftPointer] < pivot do // do-nothing"
    ],
    answer: "while A[++leftPointer] < pivot do // do-nothing"
  },
  {
    id: "mcq_5",
    type: "mcq",
    question: "What is the structure of the lab's radixsort(arr, n) pseudocode?",
    options: [
      "m = getMax(arr, n); while exp < m do: countSort(arr, n, exp)",
      "m = getMin(arr, n); for exp = 1 to m do: countSort(arr, n, exp)",
      "m = getMax(arr, n); for exp = 1 to m do: countSort(arr, n, exp)"
    ],
    answer: "m = getMax(arr, n); for exp = 1 to m do: countSort(arr, n, exp)"
  },
  {
    id: "mcq_6",
    type: "mcq",
    question: "What are the two phases of the Quick Sort Algorithm?",
    options: [
      "Comparison Phase and Swap Phase",
      "Division Phase and Recursion Phase",
      "Initialization Phase and Termination Phase"
    ],
    answer: "Division Phase and Recursion Phase"
  },
  {
    id: "mcq_7",
    type: "mcq",
    question: "What happens in the Divide step of merge sort?",
    options: [
      "merge the list into a single half without dividing it at all",
      "divide the list into three unequal parts based on value",
      "divide the list or array recursively into two halves until it can no more be divided"
    ],
    answer: "divide the list or array recursively into two halves until it can no more be divided"
  },
  {
    id: "mcq_8",
    type: "mcq",
    question: "What happens when left and right steps don't match, or when left equals right in Quick Sort?",
    options: [
      "if both left & right step does not match swap left and right; if left = right, the point where they met is the new pivot",
      "swap left and right only when their values are exactly equal",
      "if left equals right, the array is immediately considered fully sorted with no further steps"
    ],
    answer: "if both left & right step does not match swap left and right; if left = right, the point where they met is the new pivot"
  },
  {
    id: "mcq_9",
    type: "mcq",
    question: "What is true about an array with one element in merge sort?",
    options: [
      "an array with one element must first be compared to another array before being sorted",
      "an array with one element is sorted only after being reversed",
      "an array with one element is always sorted"
    ],
    answer: "an array with one element is always sorted"
  },
  {
    id: "mcq_10",
    type: "mcq",
    question: "How does countSort place elements into the output array?",
    options: [
      "for i = n - 1 downto 0 do: output[count[(arr[i] / exp) % 10]] = arr[i]; count[(arr[i] / exp) % 10] += 1",
      "for i = n - 1 downto 0 do: output[count[(arr[i] / exp) % 10] - 1] = arr[i]; count[(arr[i] / exp) % 10] -= 1",
      "for i = n - 1 downto 0 do: output[count[(arr[i] / exp) % 10] - 1] = arr[i]; count[(arr[i] / exp) % 10] += 1"
    ],
    answer: "for i = n - 1 downto 0 do: output[count[(arr[i] / exp) % 10] - 1] = arr[i]; count[(arr[i] / exp) % 10] -= 1"
  },
  {
    id: "mcq_11",
    type: "mcq",
    question: "What is the second step of Radix Sort?",
    options: [
      "define only 2 queues representing even and odd digits",
      "define 26 queues representing each letter of the alphabet",
      "define 10 queues each representing a bucket for each digit from 0 to 9"
    ],
    answer: "define 10 queues each representing a bucket for each digit from 0 to 9"
  },
  {
    id: "mcq_12",
    type: "mcq",
    question: "What condition determines whether partitionFunc breaks or swaps?",
    options: [
      "if leftPointer >= rightPointer delete leftPointer; else swap leftPointer, rightPointer",
      "if leftPointer >= rightPointer swap leftPointer, rightPointer; else break",
      "if leftPointer >= rightPointer break; else swap leftPointer, rightPointer"
    ],
    answer: "if leftPointer >= rightPointer break; else swap leftPointer, rightPointer"
  },
  {
    id: "mcq_13",
    type: "mcq",
    question: "How are leftArr and rightArr populated in the merge function?",
    options: [
      "for i = 0 to n1 - 1: leftArr[i] = arr[left - i]; for j = 0 to n2 - 1: rightArr[j] = arr[mid - 1 - j]",
      "for i = 0 to n1: leftArr[i] = arr[left + i]; for j = 0 to n2: rightArr[j] = arr[mid + j]",
      "for i = 0 to n1 - 1: leftArr[i] = arr[left + i]; for j = 0 to n2 - 1: rightArr[j] = arr[mid + 1 + j]"
    ],
    answer: "for i = 0 to n1 - 1: leftArr[i] = arr[left + i]; for j = 0 to n2 - 1: rightArr[j] = arr[mid + 1 + j]"
  },
  {
    id: "mcq_14",
    type: "mcq",
    question: "When does merge sort stop splitting the array?",
    options: [
      "it splits the array into three equal parts until each part has exactly two elements",
      "it stops splitting once the array has exactly ten elements remaining",
      "it continuously splits the array in half until it cannot be further divided, i.e., the array has only one element left"
    ],
    answer: "it continuously splits the array in half until it cannot be further divided, i.e., the array has only one element left"
  },
  {
    id: "mcq_15",
    type: "mcq",
    question: "What is the main merging loop in the merge function?",
    options: [
      "while i > n1 and j > n2 do: if leftArr[i] <= rightArr[j] then arr[k] = leftArr[i]; i = i + 1",
      "while i < n1 and j < n2 do: arr[k] = rightArr[j]; j = j + 1; k = k + 1",
      "while i < n1 and j < n2 do: if leftArr[i] <= rightArr[j] then arr[k] = leftArr[i]; i = i + 1; else arr[k] = rightArr[j]; j = j + 1; end if; k = k + 1"
    ],
    answer: "while i < n1 and j < n2 do: if leftArr[i] <= rightArr[j] then arr[k] = leftArr[i]; i = i + 1; else arr[k] = rightArr[j]; j = j + 1; end if; k = k + 1"
  },
  {
    id: "mcq_16",
    type: "mcq",
    question: "What is the first step of Radix Sort?",
    options: [
      "take input array and find the MIN number in the array",
      "take input array and find MAX number in the array",
      "take input array and remove all duplicate values"
    ],
    answer: "take input array and find MAX number in the array"
  },
  {
    id: "mcq_17",
    type: "mcq",
    question: "What is the right pointer loop in the lab's partitionFunc pseudocode?",
    options: [
      "while rightPointer < 0 && A[--rightPointer] > pivot do // do-nothing",
      "while rightPointer > 0 && A[++rightPointer] > pivot do // do-nothing",
      "while rightPointer > 0 && A[--rightPointer] > pivot do // do-nothing"
    ],
    answer: "while rightPointer > 0 && A[--rightPointer] > pivot do // do-nothing"
  },
  {
    id: "mcq_18",
    type: "mcq",
    question: "How are the left and right pointers set up in pivot selection?",
    options: [
      "take two variables that both point to the pivot itself",
      "left points to the high index and right points to the low index",
      "take two variables to point left and right of the list excluding pivot; left points to the low index and right points to the high index"
    ],
    answer: "take two variables to point left and right of the list excluding pivot; left points to the low index and right points to the high index"
  },
  {
    id: "mcq_19",
    type: "mcq",
    question: "What is the lab's mergeSort pseudocode?",
    options: [
      "if left == right do: mid = left + (right - left) / 2; merge(arr, left, mid, right)",
      "if left < right do: mid = left + (right - left) / 2; mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right); merge(arr, left, mid, right)",
      "if left < right do: mid = left * (right - left) / 2; mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right); merge(arr, left, mid, right)"
    ],
    answer: "if left < right do: mid = left + (right - left) / 2; mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right); merge(arr, left, mid, right)"
  },
  {
    id: "mcq_20",
    type: "mcq",
    question: "What is the first step in pivot selection?",
    options: [
      "choose the largest value in the array as pivot, regardless of index",
      "always choose the first index value as pivot",
      "choose any index value as pivot"
    ],
    answer: "choose any index value as pivot"
  },
  {
    id: "mcq_21",
    type: "mcq",
    question: "How are n1 and n2 calculated in the merge function?",
    options: [
      "n1 = mid - left; n2 = right - mid + 1",
      "n1 = mid - left + 1; n2 = right - mid",
      "n1 = right - left + 1; n2 = right - mid"
    ],
    answer: "n1 = mid - left + 1; n2 = right - mid"
  },
  {
    id: "mcq_22",
    type: "mcq",
    question: "What type of algorithm is Quick Sort?",
    options: [
      "a Divide & Conquer algorithm",
      "a Linear Search algorithm",
      "a Brute Force algorithm"
    ],
    answer: "a Divide & Conquer algorithm"
  },
  {
    id: "mcq_23",
    type: "mcq",
    question: "What kind of data is Radix Sort efficient for?",
    options: [
      "an efficient sorting algorithm only for variable-length strings",
      "an efficient sorting algorithm exclusively for linked lists",
      "an efficient sorting algorithm for integers or strings with fixed-size keys"
    ],
    answer: "an efficient sorting algorithm for integers or strings with fixed-size keys"
  },
  {
    id: "mcq_24",
    type: "mcq",
    question: "Why is Radix Sort called a non-comparative sorting algorithm?",
    options: [
      "it is a non-comparative sorting algorithm and avoids comparison by creating and distributing elements into buckets according to their radix",
      "it avoids using buckets entirely and instead compares elements directly",
      "it is a non-comparative algorithm that never uses buckets of any kind"
    ],
    answer: "it is a non-comparative sorting algorithm and avoids comparison by creating and distributing elements into buckets according to their radix"
  },
  {
    id: "mcq_25",
    type: "mcq",
    question: "What approach does merge sort follow?",
    options: [
      "the divide-and-conquer approach",
      "the greedy approach",
      "the linear search approach"
    ],
    answer: "the divide-and-conquer approach"
  },
  {
    id: "mcq_26",
    type: "mcq",
    question: "How are leftPointer and rightPointer initialized in partitionFunc?",
    options: [
      "leftPointer = left; rightPointer = right - 1",
      "leftPointer = left - 1; rightPointer = right",
      "leftPointer = 0; rightPointer = right - 1"
    ],
    answer: "leftPointer = left; rightPointer = right - 1"
  },
  {
    id: "mcq_27",
    type: "mcq",
    question: "What is merge sort known for?",
    options: [
      "known for being the slowest sorting algorithm available",
      "known for requiring no extra memory at all",
      "known for its efficiency and stability"
    ],
    answer: "known for its efficiency and stability"
  },
  {
    id: "mcq_28",
    type: "mcq",
    question: "How does countSort compute the cumulative count?",
    options: [
      "for i = 9 to 1 do: count[i] += count[i - 1]",
      "for i = 1 to 9 do: count[i] += count[i - 1]",
      "for i = 1 to 10 do: count[i] += count[i - 1]"
    ],
    answer: "for i = 1 to 9 do: count[i] += count[i - 1]"
  },
  {
    id: "mcq_29",
    type: "mcq",
    question: "What is Radix Sort?",
    options: [
      "a linear sorting algorithm that sorts elements alphabetically only",
      "a quadratic sorting algorithm that sorts elements by comparing them pairwise",
      "a linear sorting algorithm that sorts elements by processing them digit by digit"
    ],
    answer: "a linear sorting algorithm that sorts elements by processing them digit by digit"
  },
  {
    id: "mcq_30",
    type: "mcq",
    question: "What are the final steps of partitionFunc?",
    options: [
      "swap leftPointer, left; return right pointer",
      "swap leftPointer, right; return right pointer",
      "swap leftPointer, right; return left pointer"
    ],
    answer: "swap leftPointer, right; return left pointer"
  },
  {
    id: "mcq_31",
    type: "mcq",
    question: "What is the rule for moving the left and right pointers in Quick Sort?",
    options: [
      "while value at left is greater than pivot move right, and while value at right is less than pivot move left",
      "while value at left is less than pivot move right, and while value at right is greater than pivot move left",
      "move left only when value at right equals the pivot exactly"
    ],
    answer: "while value at left is less than pivot move right, and while value at right is greater than pivot move left"
  },
  {
    id: "mcq_32",
    type: "mcq",
    question: "What role does the partition() function play in Quick Sort?",
    options: [
      "no separate function is used; all sorting happens directly in main()",
      "a separate partition() function is used for performing this in-place sorting at every iteration",
      "a separate sort() function replaces the entire array at every iteration"
    ],
    answer: "a separate partition() function is used for performing this in-place sorting at every iteration"
  },
  {
    id: "mcq_33",
    type: "mcq",
    question: "What do steps 6 and 7 of Radix Sort involve?",
    options: [
      "repeat from step 4 based on the most significant digit only",
      "repeat from step 3 based on the next least significant digit; repeat from step 2 until all the numbers are grouped based on the most significant digit",
      "repeat from step 5 based on the next least significant digit"
    ],
    answer: "repeat from step 3 based on the next least significant digit; repeat from step 2 until all the numbers are grouped based on the most significant digit"
  },
  {
    id: "mcq_34",
    type: "mcq",
    question: "How does the merge function handle remaining left elements?",
    options: [
      "while i < n1 do: arr[k] = leftArr[i]; i = i + 1; k = k + 1",
      "while i < n1 do: arr[k] = rightArr[i]; i = i + 1; k = k + 1",
      "while j < n1 do: arr[k] = leftArr[i]; i = i + 1; k = k + 1"
    ],
    answer: "while i < n1 do: arr[k] = leftArr[i]; i = i + 1; k = k + 1"
  },
  {
    id: "mcq_35",
    type: "mcq",
    question: "How are the indices i, j, and k initialized in the merge function?",
    options: [
      "i = 0, j = 0, k = left",
      "i = left, j = mid, k = 0",
      "i = 1, j = 1, k = left"
    ],
    answer: "i = 0, j = 0, k = left"
  }
];

export const tfQuestions: TFQuestion[] = [
  {
    id: "tf_1",
    type: "tf",
    question: "An array with one element is always considered sorted in merge sort.",
    answer: true
  },
  {
    id: "tf_2",
    type: "tf",
    question: "Radix Sort is a recursive sorting algorithm that divides elements into two halves.",
    answer: false
  },
  {
    id: "tf_3",
    type: "tf",
    question: "If left and right steps do not match during partition, we should delete both elements immediately.",
    answer: false
  },
  {
    id: "tf_4",
    type: "tf",
    question: "Radix Sort is a linear sorting algorithm that sorts elements by processing them digit by digit.",
    answer: true
  },
  {
    id: "tf_5",
    type: "tf",
    question: "Merge sort is a sorting algorithm that follows the backtracking approach.",
    answer: false
  },
  {
    id: "tf_6",
    type: "tf",
    question: "Radix Sort is an efficient sorting algorithm only for floating-point numbers.",
    answer: false
  },
  {
    id: "tf_7",
    type: "tf",
    question: "In pivot selection, you can choose any index value as pivot.",
    answer: true
  },
  {
    id: "tf_8",
    type: "tf",
    question: "In the lab's partitionFunc pseudocode, leftPointer is set to left and rightPointer is set to right - 1.",
    answer: true
  },
  {
    id: "tf_9",
    type: "tf",
    question: "Radix Sort repeats from step 4 based on the most significant digit only.",
    answer: false
  },
  {
    id: "tf_10",
    type: "tf",
    question: "Quick Sort Algorithm is a Divide & Conquer algorithm.",
    answer: true
  },
  {
    id: "tf_11",
    type: "tf",
    question: "Radix Sort distributes elements into buckets based on their alphabetical order, not their radix.",
    answer: false
  },
  {
    id: "tf_12",
    type: "tf",
    question: "There are 2 phases in the Quick Sort Algorithm: Bucket Phase and Grouping Phase.",
    answer: false
  },
  {
    id: "tf_13",
    type: "tf",
    question: "In the lab's merge function, leftArr[i] = arr[left + i] for i = 0 to n1 - 1, and rightArr[j] = arr[mid + 1 + j] for j = 0 to n2 - 1.",
    answer: true
  },
  {
    id: "tf_14",
    type: "tf",
    question: "A separate partition() function is used for performing in-place sorting at every iteration of Quick Sort.",
    answer: true
  },
  {
    id: "tf_15",
    type: "tf",
    question: "Because of its bucketing process, Radix Sort has also been called insertion sort and selection sort.",
    answer: false
  },
  {
    id: "tf_16",
    type: "tf",
    question: "Merge sort splits the array into three equal parts until each part has exactly two elements.",
    answer: false
  },
  {
    id: "tf_17",
    type: "tf",
    question: "In the Division Phase of Quick Sort, the array is divided into 2 halves without ever finding a pivot point.",
    answer: false
  },
  {
    id: "tf_18",
    type: "tf",
    question: "Merge sort works by recursively dividing the input array into smaller subarrays, sorting those subarrays, then merging them back together to obtain the sorted array.",
    answer: true
  },
  {
    id: "tf_19",
    type: "tf",
    question: "In the lab's countSort pseudocode, the count array is updated using: for i = 0 to n - 1 do: count[(arr[i] / exp) % 10] += 1",
    answer: true
  },
  {
    id: "tf_20",
    type: "tf",
    question: "The lab's mergeSort pseudocode is: if left > right do: mid = left + (right - left) / 2; mergeSort(arr, left, mid); mergeSort(arr, mid + 1, right); merge(arr, left, mid, right)",
    answer: false
  },
  {
    id: "tf_21",
    type: "tf",
    question: "The first step of Radix Sort is to take the input array and find the MIN number in the array.",
    answer: false
  },
  {
    id: "tf_22",
    type: "tf",
    question: "Each digit is processed in a completely random order, without preserving prior ordering in Radix Sort.",
    answer: false
  },
  {
    id: "tf_23",
    type: "tf",
    question: "At the end of the lab's partitionFunc pseudocode, it swaps leftPointer with right, and returns the pivot.",
    answer: false
  },
  {
    id: "tf_24",
    type: "tf",
    question: "While the value at left is less than the pivot, move right; and while the value at right is greater than the pivot, move left.",
    answer: true
  },
  {
    id: "tf_25",
    type: "tf",
    question: "For elements with more than one significant digit, the bucketing process is repeated for each digit, while preserving the ordering of the prior step, until all digits have been considered.",
    answer: true
  }
];

export const fibQuestions: FIBQuestion[] = [
  {
    id: "fib_1",
    type: "fib",
    question: "Step 4 of Radix Sort inserts each number into its respective queue based on the least significant ___.",
    answer: "digit"
  },
  {
    id: "fib_2",
    type: "fib",
    question: "The final loop of countSort copies output[i] back into ___ [i] for i from 0 to n-1.",
    answer: "arr"
  },
  {
    id: "fib_3",
    type: "fib",
    question: "In step 3 of Radix Sort, the least ___ digit of each number is considered.",
    answer: "significant"
  },
  {
    id: "fib_4",
    type: "fib",
    question: "Step 5 of Radix Sort groups numbers from queue 0 to queue ___ in insertion order.",
    answer: "9"
  },
  {
    id: "fib_5",
    type: "fib",
    question: "leftArr[i] is set to arr[left + i] for i ranging from 0 to n1 - ___.",
    answer: "1"
  },
  {
    id: "fib_6",
    type: "fib",
    question: "An array with ___ element is always considered sorted in merge sort.",
    answer: "one"
  },
  {
    id: "fib_7",
    type: "fib",
    question: "Pivot selection allows choosing ___ index value as the pivot.",
    answer: "any"
  },
  {
    id: "fib_8",
    type: "fib",
    question: "countSort accumulates counts using count[i] += count[i - ___ ] for i from 1 to 9.",
    answer: "1"
  },
  {
    id: "fib_9",
    type: "fib",
    question: "In partitionFunc, the right pointer loop continues while rightPointer > ___ and A[--rightPointer] > pivot.",
    answer: "0"
  },
  {
    id: "fib_10",
    type: "fib",
    question: "Among sorting algorithms, merge sort is popular for its efficiency and ___.",
    answer: "stability"
  },
  {
    id: "fib_11",
    type: "fib",
    question: "In the Division Phase of Quick Sort, the array is divided into 2 halves by finding the ___ point.",
    answer: "pivot"
  },
  {
    id: "fib_12",
    type: "fib",
    question: "Radix Sort begins by taking the input array and finding its ___ value.",
    answer: "MAX"
  },
  {
    id: "fib_13",
    type: "fib",
    question: "The merge function's index k starts at ___ , while i and j both start at 0.",
    answer: "left"
  },
  {
    id: "fib_14",
    type: "fib",
    question: "The merge function's main loop continues while i < n1 ___ j < n2.",
    answer: "and"
  },
  {
    id: "fib_15",
    type: "fib",
    question: "mergeSort recursively calls itself on (arr, left, mid) and (arr, mid + ___ , right).",
    answer: "1"
  },
  {
    id: "fib_16",
    type: "fib",
    question: "Due to its digit-based bucketing, Radix Sort is also known as bucket sort and ___ sort.",
    answer: "digital"
  },
  {
    id: "fib_17",
    type: "fib",
    question: "partitionFunc's final line returns the ___ pointer after swapping it with right.",
    answer: "left"
  },
  {
    id: "fib_18",
    type: "fib",
    question: "Quick Sort performs ___ sorting while recursively partitioning the array.",
    answer: "in-place"
  },
  {
    id: "fib_19",
    type: "fib",
    question: "The Divide step recursively splits the array into two ___ until it can no longer be divided.",
    answer: "halves"
  },
  {
    id: "fib_20",
    type: "fib",
    question: "The bucketing process is repeated for each digit while preserving the ___ of the prior step.",
    answer: "ordering"
  },
  {
    id: "fib_21",
    type: "fib",
    question: "Quick Sort divides input arrays into ___ partitions and calls itself recursively for each.",
    answer: "two"
  },
  {
    id: "fib_22",
    type: "fib",
    question: "The merge function computes n2 as right minus ___.",
    answer: "mid"
  },
  {
    id: "fib_23",
    type: "fib",
    question: "Radix Sort is efficient for integers or strings with ___ -size keys.",
    answer: "fixed"
  },
  {
    id: "fib_24",
    type: "fib",
    question: "countSort computes the digit using (arr[i] / ___ ) % 10 to update the count array.",
    answer: "exp"
  },
  {
    id: "fib_25",
    type: "fib",
    question: "If left and right steps do not match, ___ left and right.",
    answer: "swap"
  }
];

/**
 * Utility function to shuffle an array.
 * Highly robust implementation to prevent bias or mutation.
 */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Generates a completely randomized, unique test of exactly 15 questions:
 * - 8 Multiple Choice Questions
 * - 4 True and False Questions
 * - 3 Fill in the Blanks
 * 
 * Includes thorough shuffling of question selection, final question order,
 * and even option order for Multiple Choice Questions.
 */
export function generateTest(): Question[] {
  // 1. Pick 8 unique random MCQs
  const shuffledMCQs = shuffleArray(mcqQuestions).slice(0, 8);
  // Prepare MCQs by shuffling their options
  const preparedMCQs: MCQQuestion[] = shuffledMCQs.map((q) => {
    return {
      ...q,
      options: shuffleArray(q.options)
    };
  });

  // 2. Pick 4 unique random True/False questions
  const preparedTFs = shuffleArray(tfQuestions).slice(0, 4);

  // 3. Pick 3 unique random Fill-in-the-blank questions
  const preparedFIBs = shuffleArray(fibQuestions).slice(0, 3);

  // Combine and shuffle everything
  const combined = [...preparedMCQs, ...preparedTFs, ...preparedFIBs];
  return shuffleArray(combined);
}
