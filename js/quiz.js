// Quiz System Module

// Quiz data for each day
const quizData = {
    1: [
        {
            question: "What is the time complexity of accessing an element by index in an array?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which data structure is used to implement a dynamic array in Java?",
            options: ["LinkedList", "ArrayList", "Vector", "Stack"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "What happens when you try to access an index that is out of bounds in an array?",
            options: ["Returns null", "Returns 0", "Throws ArrayIndexOutOfBoundsException", "Returns undefined"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "Which of the following are true about arrays? (Select all that apply)",
            options: ["Arrays have fixed size", "Arrays store elements of the same type", "Arrays are 0-indexed", "Arrays can grow dynamically"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is the time complexity of inserting an element at the beginning of an array?",
            options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "Which method is used to get the length of an array in Java?",
            options: ["length()", "size()", "getLength()", "count()"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the default value of an integer array element in Java?",
            options: ["null", "0", "-1", "undefined"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following operations can be done in O(1) time on an array? (Select all that apply)",
            options: ["Access by index", "Search for an element", "Insert at end (amortized)", "Delete from beginning"],
            correct: [0, 2],
            type: "msq"
        },
        {
            question: "What is the main advantage of using ArrayList over arrays in Java?",
            options: ["Faster access", "Dynamic size", "Less memory", "Thread safety"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "How do you declare an array of integers in Java?",
            options: ["int[] arr;", "array int arr;", "int arr[];", "Both A and C"],
            correct: 3,
            type: "mcq"
        }
    ],
    2: [
        {
            question: "What is the average time complexity of HashMap operations?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which data structure is best for checking if an element exists in a collection?",
            options: ["ArrayList", "LinkedList", "HashSet", "TreeSet"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "What happens when you put a duplicate key in a HashMap?",
            options: ["Throws an error", "Replaces the old value", "Keeps both values", "Adds to a list"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following are true about HashMap? (Select all that apply)",
            options: ["Allows null keys", "Maintains insertion order", "Not thread-safe", "Allows duplicate values"],
            correct: [0, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of HashSet contains() operation?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which interface does HashMap implement?",
            options: ["List", "Set", "Map", "Collection"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "What is the default initial capacity of HashMap in Java?",
            options: ["8", "16", "32", "64"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following scenarios are best suited for HashMap? (Select all that apply)",
            options: ["Frequency counting", "Lookup problems", "Maintaining sorted order", "Duplicate detection"],
            correct: [0, 1, 3],
            type: "msq"
        },
        {
            question: "What is the difference between HashMap and Hashtable?",
            options: ["HashMap is synchronized", "Hashtable allows null keys", "HashMap is faster", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "How do you iterate over a HashMap in Java?",
            options: ["Using for-each loop on entrySet()", "Using iterator on keySet()", "Both A and B", "Neither A nor B"],
            correct: 2,
            type: "mcq"
        }
    ],
    3: [
        {
            question: "What is the main benefit of using two pointers technique?",
            options: ["Reduces space complexity", "Reduces time complexity from O(n²) to O(n)", "Makes code more readable", "All of the above"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which problem is best solved using two pointers?",
            options: ["Binary search", "Finding if array is sorted", "Checking palindrome", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "In two pointers technique, pointers can move:",
            options: ["In opposite directions", "In same direction", "Both A and B", "Neither A nor B"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "Which of the following are valid two pointer patterns? (Select all that apply)",
            options: ["Left and right pointers", "Fast and slow pointers", "Three pointers", "Both A and B"],
            correct: [0, 1, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of two pointer approach for checking palindrome?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Fast and slow pointers are commonly used for:",
            options: ["Finding middle element", "Cycle detection", "Both A and B", "Neither A nor B"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "When should you consider using two pointers?",
            options: ["Array is sorted", "Need to find pairs", "Need to reverse array", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "Which problems can be solved with two pointers? (Select all that apply)",
            options: ["Two Sum (sorted array)", "Container With Most Water", "Remove Duplicates from Sorted Array", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of two pointer approach?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Two pointers technique is a:",
            options: ["Data structure", "Algorithm pattern", "Sorting algorithm", "Search algorithm"],
            correct: 1,
            type: "mcq"
        }
    ],
    4: [
        {
            question: "What is the main benefit of sliding window technique?",
            options: ["Reduces time complexity from O(n²) to O(n)", "Reduces space complexity", "Makes code more readable", "All of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which type of problems is sliding window best suited for?",
            options: ["Contiguous subarray problems", "Sorting problems", "Graph problems", "Tree problems"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of sliding window approach?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following are sliding window patterns? (Select all that apply)",
            options: ["Fixed-size window", "Variable-size window", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What do we do in window expansion?",
            options: ["Increase window size", "Decrease window size", "Keep window size same", "Reset window"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What do we do in window contraction?",
            options: ["Increase window size", "Decrease window size", "Keep window size same", "Reset window"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following are sliding window hints? (Select all that apply)",
            options: ["Contiguous subarray", "Contiguous substring", "Fixed window size", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of sliding window?",
            options: ["O(1)", "O(n)", "O(k) where k is window size", "Both A and C"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "Sliding window is primarily used for:",
            options: ["Searching", "Optimization", "Subarray/Substring processing", "Sorting"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "Which problem can be solved using sliding window?",
            options: ["Maximum sum subarray of size K", "Binary search", "Tree traversal", "Graph BFS"],
            correct: 0,
            type: "mcq"
        }
    ],
    5: [
        {
            question: "What is the main benefit of prefix sum?",
            options: ["Reduces query time from O(n) to O(1)", "Reduces space complexity", "Makes code more readable", "All of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity to compute prefix sum array?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "What is the time complexity of range sum query using prefix sum?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the formula for range sum from index i to j using prefix sum?",
            options: ["prefix[j] - prefix[i]", "prefix[j+1] - prefix[i]", "prefix[j] - prefix[i+1]", "prefix[j+1] - prefix[i+1]"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following scenarios are best for prefix sum? (Select all that apply)",
            options: ["Range sum queries", "Frequency counting", "Multiple queries on same array", "Both A and C"],
            correct: [0, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of prefix sum array?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Prefix sum is an example of:",
            options: ["Greedy algorithm", "Precomputation", "Dynamic programming", "Divide and conquer"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following can be solved using prefix sum? (Select all that apply)",
            options: ["Range sum query", "Find pivot index", "Subarray sum equals K", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What should you think when you see multiple queries on the same array?",
            options: ["Can I precompute information?", "Can I use sorting?", "Can I use hashing?", "Can I use recursion?"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Prefix sum is also known as:",
            options: ["Running sum", "Cumulative sum", "Both A and B", "Neither A nor B"],
            correct: 2,
            type: "mcq"
        }
    ],
    6: [
        {
            question: "What is the main difference between String and StringBuilder in Java?",
            options: ["String is mutable, StringBuilder is immutable", "String is immutable, StringBuilder is mutable", "Both are mutable", "Both are immutable"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "What is the time complexity of String concatenation using + operator?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "Which method returns the length of a String in Java?",
            options: ["length()", "size()", "getLength()", "count()"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are String methods in Java? (Select all that apply)",
            options: ["substring()", "charAt()", "indexOf()", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of StringBuilder append?",
            options: ["O(1) amortized", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are string patterns? (Select all that apply)",
            options: ["String traversal", "Character counting", "Palindrome patterns", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What does charAt() method return?",
            options: ["Character at specified index", "First character", "Last character", "ASCII value"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following can be used for string manipulation? (Select all that apply)",
            options: ["String", "StringBuilder", "StringBuffer", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the default value of a String reference in Java?",
            options: ["null", "empty string", "\"\"", "0"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which method is used to check if a string contains a substring?",
            options: ["contains()", "has()", "includes()", "exists()"],
            correct: 0,
            type: "mcq"
        }
    ],
    7: [
        {
            question: "What is the base case in recursion?",
            options: ["Condition that stops recursion", "First recursive call", "Last recursive call", "Initial function call"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What happens if there is no base case in recursion?",
            options: ["Stack overflow", "Compilation error", "Runtime error", "Infinite loop"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of recursive Fibonacci without memoization?",
            options: ["O(n)", "O(log n)", "O(2^n)", "O(n²)"],
            correct: 2,
            type: "mcq"
        },
        {
            question: "Which of the following are parts of recursion? (Select all that apply)",
            options: ["Base case", "Recursive case", "Call stack", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is memoization?",
            options: ["Storing results of expensive function calls", "Deleting function calls", "Optimizing memory", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of recursion?",
            options: ["O(1)", "O(n) due to call stack", "O(n²)", "O(log n)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following problems use recursion? (Select all that apply)",
            options: ["Factorial", "Fibonacci", "Tree traversal", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is tail recursion?",
            options: ["Recursive call is the last operation", "Recursive call is the first operation", "Multiple recursive calls", "No recursive calls"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the relationship between recursion and iteration?",
            options: ["They are equivalent", "Recursion is always better", "Iteration is always better", "They are unrelated"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What should you be able to do with recursion?",
            options: ["Draw recursion trees", "Trace recursive calls manually", "Both A and B", "Neither A nor B"],
            correct: 2,
            type: "mcq"
        }
    ],
    8: [
        {
            question: "What is the main advantage of linked list over array?",
            options: ["Dynamic size", "Faster access", "Less memory", "Cache friendly"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of accessing an element at index i in linked list?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "What is the time complexity of inserting at the head of linked list?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are linked list operations? (Select all that apply)",
            options: ["Insertion", "Deletion", "Traversal", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the head of a linked list?",
            options: ["First node", "Last node", "Middle node", "Any node"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the tail of a linked list?",
            options: ["First node", "Last node", "Middle node", "Any node"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following are types of linked lists? (Select all that apply)",
            options: ["Singly linked", "Doubly linked", "Circular linked", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of linked list?",
            options: ["O(n)", "O(1)", "O(log n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the disadvantage of linked list?",
            options: ["No random access", "Extra memory for pointers", "Not cache friendly", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "What should you be able to do with linked list?",
            options: ["Write a linked list from memory", "Implement all operations", "Both A and B", "Neither A nor B"],
            correct: 2,
            type: "mcq"
        }
    ],
    9: [
        {
            question: "What is the fast-slow pointer pattern used for?",
            options: ["Finding middle element and cycle detection", "Sorting", "Searching", "Tree traversal"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "How does fast pointer move compared to slow pointer?",
            options: ["2 steps at a time", "1 step at a time", "3 steps at a time", "Same speed"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of finding middle element using fast-slow pointer?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 1,
            type: "mcq"
        },
        {
            question: "Which of the following problems use fast-slow pointer? (Select all that apply)",
            options: ["Cycle detection", "Finding middle node", "Palindrome linked list", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What happens when fast pointer reaches null in a linked list?",
            options: ["Slow pointer is at middle", "Cycle detected", "End of list", "Error"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of fast-slow pointer?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are fast-slow pointer patterns? (Select all that apply)",
            options: ["Cycle problems", "Middle-node problems", "Palindrome linked-list problems", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the merge technique in linked list?",
            options: ["Merging two sorted lists", "Merging two unsorted lists", "Deleting nodes", "Inserting nodes"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of detecting cycle using fast-slow pointer?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use fast-slow pointer?",
            options: ["When you need middle element or cycle detection", "When you need to sort", "When you need to search", "When you need to delete"],
            correct: 0,
            type: "mcq"
        }
    ],
    10: [
        {
            question: "What is LIFO in stack?",
            options: ["Last In First Out", "First In First Out", "Last In Last Out", "First In Last Out"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of stack push and pop?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which data structure is used to implement stack?",
            options: ["Array or Linked List", "Tree", "Graph", "Hash Table"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are stack operations? (Select all that apply)",
            options: ["Push", "Pop", "Peek", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the main application of stack?",
            options: ["Function calls", "Undo operations", "Expression evaluation", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "What does peek operation do?",
            options: ["Returns top element without removing", "Removes top element", "Returns size", "Clears stack"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are stack problems? (Select all that apply)",
            options: ["Matching brackets", "Undo operations", "Expression evaluation", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of stack?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which Java class implements stack?",
            options: ["Stack", "Deque", "ArrayDeque", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "What happens when you pop from an empty stack?",
            options: ["Stack underflow error", "Returns null", "Returns 0", "No error"],
            correct: 0,
            type: "mcq"
        }
    ],
    10.5: [
        {
            question: "What is the result of a ^ a?",
            options: ["0", "a", "1", "-1"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the result of a ^ 0?",
            options: ["a", "0", "1", "-1"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "How do you check if a number is even using bitwise?",
            options: ["(n & 1) == 0", "(n | 1) == 0", "(n ^ 1) == 0", "(n >> 1) == 0"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "How do you check if a number is power of 2 using bitwise?",
            options: ["(n & (n-1)) == 0", "(n | (n-1)) == 0", "(n ^ (n-1)) == 0", "(n >> (n-1)) == 0"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What does left shift (<<) do?",
            options: ["Multiplies by 2", "Divides by 2", "Adds 1", "Subtracts 1"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What does right shift (>>) do?",
            options: ["Divides by 2", "Multiplies by 2", "Adds 1", "Subtracts 1"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are bitwise operators? (Select all that apply)",
            options: ["AND (&)", "OR (|)", "XOR (^)", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is XOR used for?",
            options: ["Finding unique elements", "Sorting", "Searching", "Tree traversal"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of counting set bits?",
            options: ["O(log n)", "O(n)", "O(1)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are bit manipulation properties? (Select all that apply)",
            options: ["a ^ a = 0", "a ^ 0 = a", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        }
    ],
    11: [
        {
            question: "What is monotonic stack?",
            options: ["Stack that maintains increasing or decreasing order", "Stack that maintains random order", "Stack that is always empty", "Stack that is always full"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main use of monotonic stack?",
            options: ["Finding next greater/smaller element", "Sorting", "Searching", "Tree traversal"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of monotonic stack?",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are monotonic stack patterns? (Select all that apply)",
            options: ["Next Greater Element", "Previous Greater Element", "Previous Smaller Element", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the difference between increasing and decreasing stack?",
            options: ["Increasing maintains ascending order, decreasing maintains descending", "No difference", "Increasing is faster", "Decreasing is faster"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use monotonic stack?",
            options: ["Finding next greater/smaller element", "Binary search", "Tree traversal", "Graph BFS"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of monotonic stack?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following problems use monotonic stack? (Select all that apply)",
            options: ["Daily Temperatures", "Next Greater Element", "Largest Rectangle in Histogram", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the key insight of monotonic stack?",
            options: ["Maintains elements in sorted order to find next/previous greater/smaller", "Random order", "Always empty", "Always full"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What does O(n²) become with monotonic stack?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
            correct: 0,
            type: "mcq"
        }
    ],
    12: [
        {
            question: "What is FIFO in queue?",
            options: ["First In First Out", "Last In First Out", "First In Last Out", "Last In Last Out"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of queue enqueue and dequeue?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is a circular queue?",
            options: ["Queue where last position is connected to first", "Queue that is always circular", "Queue that only stores circular data", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are queue operations? (Select all that apply)",
            options: ["Enqueue", "Dequeue", "Peek", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the main application of queue?",
            options: ["Scheduling", "Task processing", "Sliding windows", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "What is a deque?",
            options: ["Double-ended queue", "Single-ended queue", "Dynamic queue", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are queue problems? (Select all that apply)",
            options: ["Scheduling", "Task processing", "Sliding windows", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of queue?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which Java class implements queue?",
            options: ["Queue", "LinkedList", "ArrayDeque", "All of the above"],
            correct: 3,
            type: "mcq"
        },
        {
            question: "What happens when you dequeue from an empty queue?",
            options: ["Queue underflow error", "Returns null", "Returns 0", "No error"],
            correct: 0,
            type: "mcq"
        }
    ],
    13: [
        {
            question: "What is the time complexity of binary search?",
            options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main requirement for binary search?",
            options: ["Sorted array", "Unsorted array", "Any array", "Linked list"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the formula for mid in binary search?",
            options: ["left + (right-left)/2", "(left+right)/2", "right/2", "left/2"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are binary search variants? (Select all that apply)",
            options: ["Lower bound", "Upper bound", "Binary search on answer", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is lower bound?",
            options: ["First element >= target", "Last element >= target", "First element > target", "Last element > target"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is upper bound?",
            options: ["First element > target", "Last element > target", "First element >= target", "Last element >= target"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are binary search hints? (Select all that apply)",
            options: ["Sorted array", "Sorted answer space", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is the space complexity of binary search?",
            options: ["O(1) iterative, O(log n) recursive", "O(n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is binary search on answer?",
            options: ["Searching the answer itself instead of values", "Searching values", "Searching indices", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use binary search?",
            options: ["Sorted array or sorted answer space", "Unsorted array", "Linked list", "Graph"],
            correct: 0,
            type: "mcq"
        }
    ],
    14: [
        {
            question: "What is binary search on answer?",
            options: ["Searching the answer itself instead of values", "Searching values", "Searching indices", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use binary search on answer?",
            options: ["Find minimum possible X or maximum possible X", "Sorting", "Searching", "Tree traversal"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of binary search on answer?",
            options: ["O(log n)", "O(n)", "O(n²)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are examples of binary search on answer? (Select all that apply)",
            options: ["Minimum time", "Maximum capacity", "Minimum speed", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the key idea in binary search on answer?",
            options: ["Search the answer space, not the values", "Search the values", "Search indices", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which problem uses binary search on answer?",
            options: ["Koko Eating Bananas", "Binary search on array", "Linear search", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of binary search on answer?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following can be solved with binary search on answer? (Select all that apply)",
            options: ["Split Array Largest Sum", "Capacity To Ship Packages", "Aggressive Cows", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What do you think when you see 'Find minimum possible X'?",
            options: ["Binary Search on Answer", "Sorting", "Hashing", "Two Pointers"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What do you think when you see 'Find maximum possible X'?",
            options: ["Binary Search on Answer", "Sorting", "Hashing", "Two Pointers"],
            correct: 0,
            type: "mcq"
        }
    ],
    15: [
        {
            question: "What is the root of a tree?",
            options: ["Topmost node", "Bottommost node", "Middle node", "Any node"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is a leaf node?",
            options: ["Node with no children", "Node with one child", "Node with two children", "Root node"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the height of a tree?",
            options: ["Number of edges from root to deepest leaf", "Number of nodes", "Number of levels", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are tree traversals? (Select all that apply)",
            options: ["Inorder", "Preorder", "Postorder", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the order of inorder traversal?",
            options: ["Left, Root, Right", "Root, Left, Right", "Left, Right, Root", "Right, Root, Left"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the order of preorder traversal?",
            options: ["Root, Left, Right", "Left, Root, Right", "Left, Right, Root", "Right, Root, Left"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the order of postorder traversal?",
            options: ["Left, Right, Root", "Root, Left, Right", "Left, Root, Right", "Right, Root, Left"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following should you be able to do with trees? (Select all that apply)",
            options: ["Draw a binary tree", "Explain every traversal", "Write recursive traversals without looking", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of tree traversal?",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of recursive tree traversal?",
            options: ["O(h) where h is height", "O(n)", "O(n²)", "O(1)"],
            correct: 0,
            type: "mcq"
        }
    ],
    16: [
        {
            question: "What is the purpose of midway assessment?",
            options: ["Check if you can identify patterns without hints", "Learn new topics", "Practice easy problems", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time limit for midway assessment?",
            options: ["3 Hours", "1 Hour", "2 Hours", "4 Hours"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the passing score for midway assessment?",
            options: ["6-7/8", "4-5/8", "3/8", "2/8"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are midway assessment rules? (Select all that apply)",
            options: ["No notes", "No ChatGPT", "No solution videos", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What should you do if you score below 4?",
            options: ["Spend 2 days revising", "Continue to next phase", "Skip revision", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the maximum time per question?",
            options: ["25 min", "10 min", "15 min", "30 min"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are in Section A (Easy)? (Select all that apply)",
            options: ["Two Sum", "Valid Anagram", "Valid Palindrome", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "Which of the following are in Section B (Medium)? (Select all that apply)",
            options: ["Longest Substring Without Repeating Characters", "Reverse Linked List", "Daily Temperatures", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What should you do if you score 8/8?",
            options: ["Excellent", "Good", "Average", "Poor"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the purpose of midway assessment?",
            options: ["Check pattern recognition without hints", "Learn new topics", "Practice easy problems", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    17: [
        {
            question: "What is BFS in trees?",
            options: ["Level order traversal", "Depth-first traversal", "Random traversal", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What data structure is used for BFS?",
            options: ["Queue", "Stack", "Array", "Hash Table"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of BFS?",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are BFS applications? (Select all that apply)",
            options: ["Level order traversal", "Shortest path in unweighted graph", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is the difference between BFS and DFS?",
            options: ["BFS goes level by level, DFS goes deep", "DFS goes level by level, BFS goes deep", "No difference", "Both are same"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use BFS?",
            options: ["Level by level processing", "Deep traversal", "Sorting", "Searching"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of BFS?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are BFS problems? (Select all that apply)",
            options: ["Binary Tree Level Order Traversal", "Zigzag Level Order Traversal", "Right Side View", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What do you think when you hear 'Level by level'?",
            options: ["BFS", "DFS", "Binary Search", "Hashing"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main advantage of BFS?",
            options: ["Finds shortest path in unweighted graphs", "Uses less memory", "Faster than DFS", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    18: [
        {
            question: "What is the BST property?",
            options: ["Left < Root < Right", "Left > Root > Right", "Left < Root > Right", "Left > Root < Right"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of BST search?",
            options: ["O(log n) average, O(n) worst", "O(1)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What traversal gives sorted order in BST?",
            options: ["Inorder", "Preorder", "Postorder", "Level order"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are BST operations? (Select all that apply)",
            options: ["Search", "Insert", "Delete", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "Why is BST search faster than array search?",
            options: ["O(log n) vs O(n)", "BST uses less memory", "BST is easier to implement", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the worst case time complexity of BST?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are BST problems? (Select all that apply)",
            options: ["Validate BST", "Kth Smallest in BST", "Lowest Common Ancestor in BST", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of BST?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main disadvantage of BST?",
            options: ["Can become unbalanced", "Too slow", "Too much memory", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the solution to unbalanced BST?",
            options: ["Self-balancing BST (AVL, Red-Black)", "Use array instead", "Use linked list instead", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    19: [
        {
            question: "What is a heap?",
            options: ["Complete binary tree with heap property", "Binary tree", "Linked list", "Array"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the difference between min heap and max heap?",
            options: ["Min heap: smallest at root, Max heap: largest at root", "No difference", "Min heap is faster", "Max heap is faster"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of heap insert and delete?",
            options: ["O(log n)", "O(n)", "O(1)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are heap operations? (Select all that apply)",
            options: ["Insert", "Delete", "Peek", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the main use of heap?",
            options: ["Top K elements", "Sorting", "Searching", "Tree traversal"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What do you think when you hear 'Top K'?",
            options: ["Heap", "Sorting", "Hashing", "Two Pointers"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are heap problems? (Select all that apply)",
            options: ["Kth Largest Element", "Top K Frequent Elements", "Merge K Sorted Lists", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of heap?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which Java class implements heap?",
            options: ["PriorityQueue", "Stack", "Queue", "LinkedList"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of finding Kth largest using heap?",
            options: ["O(n log k)", "O(n²)", "O(n)", "O(log n)"],
            correct: 0,
            type: "mcq"
        }
    ],
    20: [
        {
            question: "What is a graph?",
            options: ["Collection of vertices and edges", "Collection of nodes only", "Collection of edges only", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the difference between directed and undirected graph?",
            options: ["Directed: edges have direction, Undirected: no direction", "No difference", "Directed is faster", "Undirected is faster"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is adjacency matrix?",
            options: ["2D array representation", "List representation", "Tree representation", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are graph representations? (Select all that apply)",
            options: ["Adjacency Matrix", "Adjacency List", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is the space complexity of adjacency matrix?",
            options: ["O(V²)", "O(V+E)", "O(V)", "O(E)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of adjacency list?",
            options: ["O(V+E)", "O(V²)", "O(V)", "O(E)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following should you be able to do with graphs? (Select all that apply)",
            options: ["Draw a graph", "Convert to adjacency list", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is the time complexity of lookup in adjacency matrix?",
            options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of lookup in adjacency list?",
            options: ["O(degree)", "O(1)", "O(n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use adjacency matrix over adjacency list?",
            options: ["Dense graphs", "Sparse graphs", "Always", "Never"],
            correct: 0,
            type: "mcq"
        }
    ],
    21: [
        {
            question: "What is DFS?",
            options: ["Depth-first search", "Depth-first sort", "Data-first search", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is BFS?",
            options: ["Breadth-first search", "Breadth-first sort", "Best-first search", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What data structure is used for DFS?",
            options: ["Stack or recursion", "Queue", "Array", "Hash Table"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What data structure is used for BFS?",
            options: ["Queue", "Stack", "Array", "Hash Table"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are graph traversal patterns? (Select all that apply)",
            options: ["Islands", "Components", "Connected Regions", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of BFS/DFS?",
            options: ["O(V+E)", "O(V)", "O(E)", "O(V²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What do you think when you see Islands/Components?",
            options: ["BFS/DFS", "Sorting", "Hashing", "Binary Search"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are DFS/BFS problems? (Select all that apply)",
            options: ["Number of Islands", "Flood Fill", "Clone Graph", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of DFS?",
            options: ["O(V) for recursion stack", "O(1)", "O(V²)", "O(E)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of BFS?",
            options: ["O(V)", "O(1)", "O(V²)", "O(E)"],
            correct: 0,
            type: "mcq"
        }
    ],
    22: [
        {
            question: "What is topological sort?",
            options: ["Linear ordering of vertices in DAG", "Sorting vertices randomly", "Sorting edges", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is DAG?",
            options: ["Directed Acyclic Graph", "Directed Cyclic Graph", "Undirected Acyclic Graph", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is Kahn's algorithm?",
            options: ["Topological sort using BFS", "Topological sort using DFS", "Cycle detection", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are topological sort applications? (Select all that apply)",
            options: ["Course Schedule", "Task scheduling", "Build dependencies", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of topological sort?",
            options: ["O(V+E)", "O(V)", "O(E)", "O(V²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is cycle detection in directed graph?",
            options: ["Detect if there is a cycle", "Remove cycles", "Create cycles", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are graph advanced topics? (Select all that apply)",
            options: ["Cycle Detection", "Topological Sort", "DAG", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the space complexity of topological sort?",
            options: ["O(V)", "O(1)", "O(V²)", "O(E)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which problem uses topological sort?",
            options: ["Course Schedule", "Binary Search", "Tree Traversal", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main use of topological sort?",
            options: ["Task scheduling with dependencies", "Sorting", "Searching", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    23: [
        {
            question: "What is the main idea of greedy algorithm?",
            options: ["Make locally optimal choice to get globally optimal solution", "Make globally optimal choice", "Try all possibilities", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are greedy patterns? (Select all that apply)",
            options: ["Interval problems", "Scheduling problems", "Resource allocation", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the greedy choice property?",
            options: ["Making locally optimal choice", "Making globally optimal choice", "Trying all possibilities", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "When should you use greedy?",
            options: ["Maximize/Minimize with sorted input", "Unsorted input", "When you need exact solution", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What do you think when you see Maximize/Minimize/Schedule/Intervals?",
            options: ["Greedy", "DP", "Binary Search", "Hashing"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are greedy problems? (Select all that apply)",
            options: ["Activity Selection", "Jump Game", "Gas Station", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of greedy?",
            options: ["O(n log n) usually due to sorting", "O(n)", "O(n²)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main disadvantage of greedy?",
            options: ["May not always give optimal solution", "Too slow", "Too much memory", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following use sorting + greedy? (Select all that apply)",
            options: ["Interval problems", "Scheduling problems", "Resource allocation", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the key insight in greedy?",
            options: ["Local optimum leads to global optimum", "Global optimum leads to local optimum", "Try all possibilities", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    24: [
        {
            question: "What is the main idea of DP?",
            options: ["Break problem into overlapping subproblems", "Try all possibilities", "Greedy approach", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is overlapping subproblems?",
            options: ["Same subproblems solved multiple times", "Different subproblems", "No subproblems", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is optimal substructure?",
            options: ["Optimal solution can be constructed from optimal solutions of subproblems", "No relation between subproblems", "Subproblems are independent", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are DP techniques? (Select all that apply)",
            options: ["Memoization", "Tabulation", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is memoization?",
            options: ["Top-down with caching", "Bottom-up", "Both A and B", "Neither A nor B"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is tabulation?",
            options: ["Bottom-up with table", "Top-down", "Both A and B", "Neither A nor B"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the DP process?",
            options: ["Define State → Find Recurrence → Memoize → Tabulation", "Just memoize", "Just tabulate", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are DP problems? (Select all that apply)",
            options: ["Climbing Stairs", "House Robber", "Coin Change", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of DP with memoization?",
            options: ["O(n) or O(n²) depending on state", "O(2^n)", "O(n³)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What should you understand about DP?",
            options: ["Why DP works, not just memorizing code", "Just memorize code", "Neither A nor B", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    25: [
        {
            question: "What is 1D DP?",
            options: ["DP with single dimension state", "DP with two dimensions", "DP with three dimensions", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is state transition in DP?",
            options: ["How state changes from previous states", "Initial state", "Final state", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is decision making in DP?",
            options: ["Choosing optimal choice at each state", "Random choice", "Greedy choice", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are 1D DP problems? (Select all that apply)",
            options: ["Coin Change", "Decode Ways", "Maximum Product Subarray", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What should you be able to do with intermediate DP?",
            options: ["Derive transitions yourself", "Memorize code", "Neither A nor B", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of 1D DP?",
            options: ["O(n) or O(n*k)", "O(n²)", "O(2^n)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of 1D DP with tabulation?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following use 1D DP? (Select all that apply)",
            options: ["Partition Equal Subset Sum", "Combination Sum IV", "Integer Break", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the key difference between 1D and 2D DP?",
            options: ["Number of dimensions in state", "Time complexity", "Space complexity", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main challenge in intermediate DP?",
            options: ["Deriving state transitions", "Memoization", "Tabulation", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    26: [
        {
            question: "What is 2D DP?",
            options: ["DP with two dimensions in state", "DP with single dimension", "DP with three dimensions", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is grid DP?",
            options: ["DP on 2D grid", "DP on array", "DP on tree", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is string DP?",
            options: ["DP on strings", "DP on arrays", "DP on graphs", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are 2D DP problems? (Select all that apply)",
            options: ["Unique Paths", "Longest Common Subsequence", "Edit Distance", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of 2D DP?",
            options: ["O(m*n)", "O(m+n)", "O(m²+n²)", "O(1)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of 2D DP with tabulation?",
            options: ["O(m*n)", "O(1)", "O(m+n)", "O(m²+n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are 2D DP patterns? (Select all that apply)",
            options: ["Matrix", "Strings", "Sequence Matching", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is 0/1 Knapsack?",
            options: ["Each item can be taken 0 or 1 time", "Each item can be taken multiple times", "Fractional items allowed", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following use 2D DP? (Select all that apply)",
            options: ["Edit Distance", "Longest Palindromic Subsequence", "0/1 Knapsack", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the main challenge in 2D DP?",
            options: ["Defining 2D state and transitions", "Memoization", "Tabulation", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    27: [
        {
            question: "What is a Trie?",
            options: ["Prefix tree", "Binary tree", "Balanced tree", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main use of Trie?",
            options: ["Prefix matching, autocomplete, dictionary", "Sorting", "Searching", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of Trie operations?",
            options: ["O(m) where m is length of word", "O(1)", "O(n)", "O(n²)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are Trie operations? (Select all that apply)",
            options: ["Insert", "Search", "StartsWith", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What do you think when you hear Prefix/Autocomplete/Dictionary?",
            options: ["Trie", "HashMap", "Tree", "Graph"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is backtracking?",
            options: ["Choose → Explore → Undo", "Choose → Explore → Done", "Just Explore", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What do you think when you hear Generate all possible/Find all combinations?",
            options: ["Backtracking", "DP", "Greedy", "Binary Search"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are backtracking patterns? (Select all that apply)",
            options: ["Generate all subsets", "Generate all permutations", "Find all combinations", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What is the time complexity of backtracking?",
            options: ["O(2^n) or O(n!) depending on problem", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of backtracking?",
            options: ["O(n) for recursion stack", "O(1)", "O(n²)", "O(n!)"],
            correct: 0,
            type: "mcq"
        }
    ],
    28: [
        {
            question: "What is DSU (Disjoint Set Union)?",
            options: ["Data structure for managing connected components", "Sorting algorithm", "Searching algorithm", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main operation of DSU?",
            options: ["Find and Union", "Insert and Delete", "Push and Pop", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is path compression in DSU?",
            options: ["Flattening the tree structure", "Creating new paths", "Deleting paths", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is union by rank in DSU?",
            options: ["Attaching smaller tree to larger tree", "Attaching larger tree to smaller tree", "Random attachment", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time complexity of DSU operations with path compression and union by rank?",
            options: ["O(α(n)) almost O(1)", "O(n)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What does DSU answer efficiently?",
            options: ["Are these nodes connected?", "What is the shortest path?", "Is this a cycle?", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are DSU applications? (Select all that apply)",
            options: ["Connected Components", "Dynamic Connectivity", "Network Connections", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What do you think when you hear Connected Components/Dynamic Connectivity?",
            options: ["DSU/Union Find", "BFS/DFS", "Binary Search", "Hashing"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the space complexity of DSU?",
            options: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main advantage of DSU over BFS/DFS for connectivity?",
            options: ["More efficient for dynamic connectivity queries", "Simpler to implement", "Less memory", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ],
    29: [
        {
            question: "What is the purpose of Mock OA?",
            options: ["Simulate actual Online Assessment", "Learn new topics", "Practice easy problems", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the time limit for Mock OA?",
            options: ["3 Hours", "1 Hour", "2 Hours", "4 Hours"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the passing score for Mock OA?",
            options: ["5-6 Solved", "3-4 Solved", "7-8 Solved", "All of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are Mock OA rules? (Select all that apply)",
            options: ["No Notes", "No Hints", "No AI", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "What should you do after Mock OA?",
            options: ["Take one actual OA from LeetCode/HackerRank", "Rest", "Learn new topics", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Why is Mock OA important?",
            options: ["Solving individually ≠ solving under OA pressure", "It's easier than actual OA", "It's harder than actual OA", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are in Mock OA Medium? (Select all that apply)",
            options: ["Longest Substring Without Repeating Characters", "Reverse Linked List", "Binary Tree Level Order Traversal", "Number of Islands", "All of the above"],
            correct: [0, 1, 2, 3, 4],
            type: "msq"
        },
        {
            question: "Which of the following are in Mock OA Medium-Hard? (Select all that apply)",
            options: ["Course Schedule", "Coin Change", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What does 5-6 Solved indicate?",
            options: ["Placement Ready", "Need More Practice", "Excellent", "Poor"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What does 7-8 Solved indicate?",
            options: ["Excellent", "Placement Ready", "Need More Practice", "Poor"],
            correct: 0,
            type: "mcq"
        }
    ],
    30: [
        {
            question: "What is the purpose of Final Assessment?",
            options: ["Measure actual progress", "Learn new topics", "Practice easy problems", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What should you revise in Part A?",
            options: ["All core topics", "Only new topics", "Only easy topics", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What should you create for each topic?",
            options: ["1-page cheat sheet", "10-page notes", "No notes", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are core topics covered? (Select all that apply)",
            options: ["Arrays, Strings, Hashing", "Linked Lists, Stack, Queue", "Trees, BST, Heap, Graphs, DP", "All of the above"],
            correct: [0, 1, 2, 3],
            type: "msq"
        },
        {
            question: "How many problems will you have solved approximately?",
            options: ["120–160", "50–100", "200–250", "20–50"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What companies are you ready for after this month?",
            options: ["TCS, Infosys, Wipro, Accenture", "Amazon, Microsoft, Atlassian", "Google, Facebook", "All of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What should you do after this month?",
            options: ["Mock interviews, Medium problems, Core CS, AI/ML projects", "Learn new DSA topics", "Practice easy problems only", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "Which of the following are advanced topics covered? (Select all that apply)",
            options: ["Trie, DSU, Backtracking", "Bit Manipulation", "Both A and B", "Neither A nor B"],
            correct: [0, 1, 2],
            type: "msq"
        },
        {
            question: "What is the foundation for Amazon/Microsoft/Atlassian?",
            options: ["Good foundation from this month", "Not enough", "Need more time", "None of the above"],
            correct: 0,
            type: "mcq"
        },
        {
            question: "What is the main outcome after Day 30?",
            options: ["Ready for placement with strong DSA foundation", "Just started learning", "Halfway through", "None of the above"],
            correct: 0,
            type: "mcq"
        }
    ]
};

// Load quiz for a specific day
async function loadQuiz(dayId) {
    const quizContainer = document.getElementById('quiz-container');
    if (!quizContainer) return;

    const questions = quizData[dayId];
    if (!questions) {
        quizContainer.innerHTML = '<p class="text-secondary">No quiz available for this day yet.</p>';
        return;
    }

    quizContainer.innerHTML = '';
    
    questions.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.dataset.questionIndex = index;

        const questionText = document.createElement('div');
        questionText.className = 'quiz-question-text';
        questionText.textContent = `${index + 1}. ${q.question}`;
        questionDiv.appendChild(questionText);

        const optionsDiv = document.createElement('div');
        optionsDiv.className = 'quiz-options';

        q.options.forEach((option, optIndex) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'quiz-option';
            
            const input = document.createElement('input');
            input.type = q.type === 'msq' ? 'checkbox' : 'radio';
            input.name = `question-${index}`;
            input.value = optIndex;
            input.dataset.questionIndex = index;
            input.dataset.optionIndex = optIndex;

            const label = document.createElement('label');
            label.textContent = option;
            label.style.cursor = 'pointer';
            label.style.flex = '1';

            optionDiv.appendChild(input);
            optionDiv.appendChild(label);
            
            optionDiv.onclick = (e) => {
                if (e.target !== input) {
                    input.checked = !input.checked;
                }
                updateOptionStyle(optionDiv, input, q.type);
            };

            optionsDiv.appendChild(optionDiv);
        });

        questionDiv.appendChild(optionsDiv);
        quizContainer.appendChild(questionDiv);
    });
}

// Update option style when selected
function updateOptionStyle(optionDiv, input, type) {
    // Remove selected class from all options in this question
    const questionDiv = optionDiv.closest('.quiz-question');
    const allOptions = questionDiv.querySelectorAll('.quiz-option');
    
    if (type === 'mcq') {
        allOptions.forEach(opt => opt.classList.remove('selected'));
        if (input.checked) {
            optionDiv.classList.add('selected');
        }
    } else {
        if (input.checked) {
            optionDiv.classList.add('selected');
        } else {
            optionDiv.classList.remove('selected');
        }
    }
}

// Submit quiz
async function submitQuiz() {
    const dayId = typeof DAY_ID !== 'undefined' ? DAY_ID : 1;
    const questions = quizData[dayId];
    if (!questions) return;

    let score = 0;
    let answered = 0;

    questions.forEach((q, index) => {
        const questionDiv = document.querySelector(`.quiz-question[data-question-index="${index}"]`);
        const inputs = questionDiv.querySelectorAll('input');
        
        let userAnswers = [];
        inputs.forEach(input => {
            if (input.checked) {
                userAnswers.push(parseInt(input.value));
            }
        });

        if (userAnswers.length > 0) {
            answered++;
            
            // Check if answer is correct
            let isCorrect = false;
            if (q.type === 'mcq') {
                isCorrect = userAnswers[0] === q.correct;
            } else {
                // For MSQ, compare arrays
                if (Array.isArray(q.correct)) {
                    isCorrect = arraysEqual(userAnswers.sort(), q.correct.sort());
                }
            }

            if (isCorrect) {
                score++;
            }

            // Show correct/incorrect
            inputs.forEach(input => {
                const optionDiv = input.closest('.quiz-option');
                const optIndex = parseInt(input.value);
                
                if (q.type === 'mcq') {
                    if (optIndex === q.correct) {
                        optionDiv.classList.add('correct');
                    } else if (input.checked && optIndex !== q.correct) {
                        optionDiv.classList.add('incorrect');
                    }
                } else {
                    if (q.correct.includes(optIndex)) {
                        optionDiv.classList.add('correct');
                    } else if (input.checked && !q.correct.includes(optIndex)) {
                        optionDiv.classList.add('incorrect');
                    }
                }
            });
        }
    });

    // Calculate percentage
    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 70;

    // Display result
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
        <div class="card" style="text-align: center; padding: ${getComputedStyle(document.documentElement).getPropertyValue('--spacing-lg')};">
            <h3 style="color: ${passed ? 'var(--success)' : 'var(--danger)'}">
                ${passed ? '🎉 Passed!' : '❌ Not Passed'}
            </h3>
            <p class="mb-md">Your Score: ${score}/${questions.length} (${percentage}%)</p>
            <p class="text-secondary">
                ${passed ? 'Great job! You can mark this day as complete.' : 'You need 70% to pass. Review the material and try again.'}
            </p>
        </div>
    `;

    // Save quiz result to Firebase if user is logged in
    try {
        const user = await getCurrentUser();
        if (user) {
            await saveQuizResult(user.uid, dayId, score, questions.length, passed);
        }
    } catch (error) {
        console.error('Error saving quiz result:', error);
    }

    // Disable submit button
    document.getElementById('submit-quiz').disabled = true;
    document.getElementById('submit-quiz').textContent = 'Quiz Submitted';
}

// Save quiz result to Firestore
async function saveQuizResult(userId, dayId, score, totalQuestions, passed) {
    try {
        await db.collection('users').doc(userId).update({
            [`quiz.day${dayId}`]: {
                score: score,
                total: totalQuestions,
                percentage: (score / totalQuestions) * 100,
                passed: passed,
                completedAt: firebase.firestore.FieldValue.serverTimestamp()
            }
        });
        console.log('Quiz result saved successfully');
    } catch (error) {
        console.error('Error saving quiz result:', error);
    }
}

// Helper function to compare arrays
function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// Get quiz result for a day
async function getQuizResult(userId, dayId) {
    try {
        const userDoc = await db.collection('users').doc(userId).get();
        if (userDoc.exists) {
            const userData = userDoc.data();
            return userData.quiz && userData.quiz[`day${dayId}`] ? userData.quiz[`day${dayId}`] : null;
        }
        return null;
    } catch (error) {
        console.error('Error getting quiz result:', error);
        return null;
    }
}
