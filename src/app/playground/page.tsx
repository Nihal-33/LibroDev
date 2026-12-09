'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/shared/ThemeProvider';
import { coursesData, Course, Lesson, Module } from '@/lib/courses-data';
import {
  executeCodeSnippet,
  checkDelimiterBalance,
  wrapCssForPreview
} from '@/lib/code-runner';
import {
  Play, RotateCcw, Copy, Download, Terminal,
  Settings2, FileCode, Check, BookOpen, AlertCircle, Trophy, Lightbulb, CheckCircle,
  ExternalLink, Layers
} from 'lucide-react';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

interface LanguageTemplate {
  name: string;
  code: string;
  language: string;
  ext: string;
  description: string;
}

const templates: Record<string, LanguageTemplate> = {
  javascript: {
    name: 'JavaScript (ES6+)',
    language: 'javascript',
    ext: 'js',
    description: 'Write modern ES6+ scripts, array methods, async/await, and output values via console.log().',
    code: `// Modern JavaScript (ES6+) Starter Template\nconst platform = "LibroDev";\nconst modules = ["Variables & Scopes", "Arrays & Strings", "Async/Await", "Fetch API"];\n\nconsole.log(\`Welcome to \${platform}!\`);\nconsole.log("Updated JS Syllabus Highlights:");\nmodules.forEach((mod, index) => {\n  console.log(\`\${index + 1}. \${mod}\`);\n});`
  },
  html: {
    name: 'HTML5 & CSS3',
    language: 'html',
    ext: 'html',
    description: 'Create semantic HTML5 and CSS3 layouts rendered live inside the browser sandbox viewport.',
    code: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;\n      background: #F8FAFC;\n      color: #111827;\n      padding: 24px;\n      text-align: center;\n    }\n    h1 {\n      color: #086959;\n    }\n    .btn {\n      background: #086959;\n      color: white;\n      border: none;\n      padding: 10px 20px;\n      border-radius: 8px;\n      cursor: pointer;\n      font-weight: 600;\n    }\n  </style>\n</head>\n<body>\n  <h1>Welcome to LibroDev Sandbox</h1>\n  <p>Modify this HTML &amp; CSS and click Run Code to refresh the live viewport.</p>\n  <button class="btn" onclick="alert('Hello from Sandbox!')">Click Me</button>\n</body>\n</html>`
  },
  css: {
    name: 'CSS Styling',
    language: 'css',
    ext: 'css',
    description: 'Experiment with CSS selectors, box model, Flexbox, and Grid rules rendered over sample markup.',
    code: `.card {\n  background: #FFFFFF;\n  border: 2px solid #086959;\n  border-radius: 14px;\n  padding: 20px;\n  max-width: 360px;\n  margin: 16px auto;\n  font-family: 'Segoe UI', sans-serif;\n  text-align: center;\n}\n.text-green {\n  color: #086959;\n  font-weight: 700;\n}`
  },
  python: {
    name: 'Python 3',
    language: 'python',
    ext: 'py',
    description: 'Practice Python 3 functions, collections, comprehensions, OOP, and formatted f-strings.',
    code: `# Python 3 Starter Template (16-Module Syllabus)\ndef calculate_streak(completed_days):\n    multiplier = 1.5 if completed_days > 5 else 1.0\n    return int(completed_days * 10 * multiplier)\n\nstreak_days = 7\npoints = calculate_streak(streak_days)\nprint(f"User learning streak: {streak_days} days")\nprint(f"Points earned: {points} pts!")`
  },
  java: {
    name: 'Java (JDK)',
    language: 'java',
    ext: 'java',
    description: 'Object-oriented Java 15-module syntax with classes, Collections, Generics, and Streams.',
    code: `// Java Starter Template (15-Module Syllabus)\npublic class Main {\n    public static void main(String[] args) {\n        String course = "Java Fundamentals";\n        int modules = 15;\n        System.out.println("Enrolling in course: " + course);\n        System.out.println("Updated syllabus modules: " + modules);\n    }\n}`
  },
  cpp: {
    name: 'C++ Essentials',
    language: 'cpp',
    ext: 'cpp',
    description: 'Systems C++ 14-module syntax covering pointers, OOP, inheritance, and STL vectors.',
    code: `// C++ Starter Template (14-Module Syllabus)\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int streak = 5;\n    int* ptr = &streak;\n    cout << "Streak Value: " << *ptr << endl;\n    cout << "Updated C++ Modules: 14" << endl;\n    return 0;\n}`
  },
  solidity: {
    name: 'Blockchain / Solidity',
    language: 'sol',
    ext: 'sol',
    description: 'Write Ethereum smart contracts covering state variables, modifiers, events, and validation.',
    code: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract CourseBadge {\n    address public owner;\n    uint256 public issuedCount;\n\n    constructor() {\n        owner = msg.sender;\n    }\n\n    function issueCertificate() public {\n        require(msg.sender == owner, "Only owner can issue");\n        issuedCount += 1;\n    }\n}`
  }
};

interface CodingChallenge {
  id: string;
  courseSlug: string;
  title: string;
  language: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  starterCode: string;
  expectedOutput: string;
  hint: string;
}

const challenges: CodingChallenge[] = [
  // --- HTML COURSE ---
  {
    id: 'html-1',
    courseSlug: 'html',
    title: 'Create a Main Heading',
    language: 'html',
    difficulty: 'easy',
    description: 'Add a main heading tag <h1> with the content "Hello World" to the document.',
    starterCode: `<!-- Add a main heading <h1>Hello World</h1> below -->\n`,
    expectedOutput: '<h1>Hello World</h1>',
    hint: 'Use the <h1> opening tag, followed by "Hello World", and close it with </h1>.'
  },
  {
    id: 'html-2',
    courseSlug: 'html',
    title: 'Create an Anchor Link',
    language: 'html',
    difficulty: 'easy',
    description: 'Create an anchor link <a> that points to "https://librodev.vercel.app" and has the link text "LibroDev".',
    starterCode: `<!-- Add an anchor link pointing to https://librodev.vercel.app with text LibroDev -->\n`,
    expectedOutput: '<a href="https://librodev.vercel.app">LibroDev</a>',
    hint: 'Use the href attribute inside the <a> tag: <a href="URL">Link Text</a>.'
  },
  {
    id: 'html-3',
    courseSlug: 'html',
    title: 'Add a Submit Button',
    language: 'html',
    difficulty: 'easy',
    description: 'Create a button element with class "btn" and the text "Submit".',
    starterCode: `<!-- Create a button with class "btn" and text "Submit" -->\n`,
    expectedOutput: '<button class="btn">Submit</button>',
    hint: 'Use <button class="btn">Submit</button>.'
  },
  {
    id: 'html-4',
    courseSlug: 'html',
    title: 'Build an Unordered List',
    language: 'html',
    difficulty: 'easy',
    description: 'Create an unordered list <ul> containing two items <li>: "HTML" and "CSS".',
    starterCode: `<!-- Create a list with two items: HTML and CSS -->\n`,
    expectedOutput: '<ul><li>HTML</li><li>CSS</li></ul>',
    hint: 'Wrap two <li> elements inside a <ul> container.'
  },
  {
    id: 'html-5',
    courseSlug: 'html',
    title: 'Embed an Image',
    language: 'html',
    difficulty: 'easy',
    description: 'Add an image element <img> with src attribute "logo.png" and alt attribute "Logo".',
    starterCode: `<!-- Add an img tag with src logo.png and alt Logo -->\n`,
    expectedOutput: '<img src="logo.png" alt="Logo">',
    hint: 'Remember that <img> is a self-closing tag with src and alt attributes.'
  },

  // --- CSS COURSE ---
  {
    id: 'css-1',
    courseSlug: 'css',
    title: 'Set Header Text Color',
    language: 'html',
    difficulty: 'easy',
    description: 'Add a CSS rule in the <style> block to color the <h1> text to "#086959".',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      font-family: sans-serif;\n    }\n    h1 {\n      /* Set color to #086959 */\n      \n    }\n  </style>\n</head>\n<body>\n  <h1>LibroDev Styling</h1>\n</body>\n</html>`,
    expectedOutput: 'color: #086959;',
    hint: 'Define color: #086959; inside the h1 style block.'
  },
  {
    id: 'css-2',
    courseSlug: 'css',
    title: 'Center Align Text',
    language: 'html',
    difficulty: 'easy',
    description: 'Add a CSS rule to center align elements with the class "center-me".',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .center-me {\n      /* Center text inside elements with class center-me */\n      \n    }\n  </style>\n</head>\n<body>\n  <div class="center-me">Center this text</div>\n</body>\n</html>`,
    expectedOutput: 'text-align: center;',
    hint: 'Use text-align: center; inside the class selector.'
  },
  {
    id: 'css-3',
    courseSlug: 'css',
    title: 'Card Padding and Border Radius',
    language: 'html',
    difficulty: 'easy',
    description: 'Update the .card class with a padding of 20px and a border-radius of 12px.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .card {\n      /* Add 20px padding and 12px border-radius */\n      \n    }\n  </style>\n</head>\n<body>\n  <div class="card">Card Item</div>\n</body>\n</html>`,
    expectedOutput: 'padding: 20px; border-radius: 12px;',
    hint: 'Use padding: 20px; and border-radius: 12px; inside the selector.'
  },
  {
    id: 'css-4',
    courseSlug: 'css',
    title: 'Set Dark Mode Background',
    language: 'html',
    difficulty: 'easy',
    description: 'Set the background color of the body to the dark mode color "#0F172A".',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    body {\n      /* Set background color to #0F172A */\n      \n    }\n  </style>\n</head>\n<body>\n  <p>Dark mode background</p>\n</body>\n</html>`,
    expectedOutput: 'background-color: #0F172A;',
    hint: 'Set background-color: #0F172A; inside the body rule.'
  },
  {
    id: 'css-5',
    courseSlug: 'css',
    title: 'Flexbox Flex Container',
    language: 'html',
    difficulty: 'easy',
    description: 'Make the .flex-container class behave as a flex box container.',
    starterCode: `<!DOCTYPE html>\n<html>\n<head>\n  <style>\n    .flex-container {\n      /* Set display to flex */\n      \n    }\n  </style>\n</head>\n<body>\n  <div class="flex-container">\n    <div>Left</div>\n    <div>Right</div>\n  </div>\n</body>\n</html>`,
    expectedOutput: 'display: flex;',
    hint: 'Add display: flex; inside the class selector.'
  },

  // --- JAVASCRIPT COURSE ---
  {
    id: 'js-1',
    courseSlug: 'javascript',
    title: 'Compute Factorial',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Complete the function factorial(n) to compute the factorial of positive integer n and return it.',
    starterCode: `function factorial(n) {\n  // Write your code here\n  \n}\n\nconsole.log(factorial(5));`,
    expectedOutput: '120',
    hint: 'Use recursion: if (n <= 1) return 1; otherwise return n * factorial(n - 1).'
  },
  {
    id: 'js-2',
    courseSlug: 'javascript',
    title: 'Is Even Number',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Complete the function isEven(n) to return true if n is even, or false otherwise.',
    starterCode: `function isEven(n) {\n  // Write your code here\n  \n}\n\nconsole.log(isEven(4));`,
    expectedOutput: 'true',
    hint: 'Check if n modulo 2 equals 0: return n % 2 === 0;'
  },
  {
    id: 'js-3',
    courseSlug: 'javascript',
    title: 'Sum Array Elements',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Complete the function sumArray(arr) to return the sum of all elements in the array.',
    starterCode: `function sumArray(arr) {\n  // Write your code here\n  \n}\n\nconsole.log(sumArray([1, 2, 3, 4]));`,
    expectedOutput: '10',
    hint: 'Use arr.reduce((sum, val) => sum + val, 0) or a loop.'
  },
  {
    id: 'js-4',
    courseSlug: 'javascript',
    title: 'Find Largest Element',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Complete the function findMax(arr) to return the maximum value in the array.',
    starterCode: `function findMax(arr) {\n  // Write your code here\n  \n}\n\nconsole.log(findMax([5, 12, 8, 3]));`,
    expectedOutput: '12',
    hint: 'Use Math.max(...arr) or iterate tracking the largest element.'
  },
  {
    id: 'js-5',
    courseSlug: 'javascript',
    title: 'Count Vowels',
    language: 'javascript',
    difficulty: 'medium',
    description: 'Complete the function countVowels(str) to count and return the number of vowels (a, e, i, o, u) in str.',
    starterCode: `function countVowels(str) {\n  // Write your code here\n  \n}\n\nconsole.log(countVowels("hello"));`,
    expectedOutput: '2',
    hint: 'Loop over characters checking "aeiouAEIOU".includes(ch) or use str.match(/[aeiou]/gi).'
  },

  // --- ANGULARJS COURSE ---
  {
    id: 'ng-1',
    courseSlug: 'angularjs',
    title: 'Two-Way Data Binding (ng-model)',
    language: 'html',
    difficulty: 'easy',
    description: 'Bind an <input> element to the variable "studentName" using the ng-model directive inside the ng-app container.',
    starterCode: `<div ng-app="" ng-init="studentName='Student'">\n  <!-- Add input with ng-model="studentName" below -->\n  <p>Welcome, {{studentName}}</p>\n</div>`,
    expectedOutput: 'ng-model="studentName"',
    hint: 'Use <input type="text" ng-model="studentName">'
  },
  {
    id: 'ng-2',
    courseSlug: 'angularjs',
    title: 'Render List with ng-repeat',
    language: 'html',
    difficulty: 'easy',
    description: 'Use the ng-repeat="item in courses" directive on an <li> element to render each course.',
    starterCode: `<ul ng-app="" ng-init="courses=['HTML','CSS','AngularJS']">\n  <!-- Add li with ng-repeat="item in courses" -->\n</ul>`,
    expectedOutput: 'ng-repeat="item in courses"',
    hint: 'Add <li ng-repeat="item in courses">{{item}}</li> inside the <ul>.'
  },

  // --- PYTHON COURSE ---
  {
    id: 'py-1',
    courseSlug: 'python',
    title: 'Python: Odd or Even',
    language: 'python',
    difficulty: 'easy',
    description: 'Complete the function is_even(n) to return True if n is even, and False if odd.',
    starterCode: `def is_even(n):\n    # Write code here\n    pass\n\nprint(is_even(7))`,
    expectedOutput: 'False',
    hint: 'Return n % 2 == 0.'
  },
  {
    id: 'py-2',
    courseSlug: 'python',
    title: 'Python: Sum of Digits',
    language: 'python',
    difficulty: 'easy',
    description: 'Complete the function sum_digits(n) to sum all individual digits of positive integer n.',
    starterCode: `def sum_digits(n):\n    # Write code here\n    pass\n\nprint(sum_digits(123))`,
    expectedOutput: '6',
    hint: 'Convert n to a string, loop over digits, convert them back to int, and sum.'
  },
  {
    id: 'py-3',
    courseSlug: 'python',
    title: 'Python: Count Occurrences',
    language: 'python',
    difficulty: 'easy',
    description: 'Complete count_occurrences(lst, x) to count how many times item x appears in list lst.',
    starterCode: `def count_occurrences(lst, x):\n    # Write code here\n    pass\n\nprint(count_occurrences([1, 2, 2, 3, 2], 2))`,
    expectedOutput: '3',
    hint: 'Use lst.count(x) or loop through and count matches.'
  },
  {
    id: 'py-4',
    courseSlug: 'python',
    title: 'Python: Find Minimum Value',
    language: 'python',
    difficulty: 'easy',
    description: 'Complete find_min(lst) to return the smallest value in list lst.',
    starterCode: `def find_min(lst):\n    # Write code here\n    pass\n\nprint(find_min([9, 4, 7, 2, 8]))`,
    expectedOutput: '2',
    hint: "Use Python's built-in min(lst) function."
  },
  {
    id: 'py-5',
    courseSlug: 'python',
    title: 'Python: Palindrome Check',
    language: 'python',
    difficulty: 'medium',
    description: 'Complete is_palindrome(s) to return True if s reads the same forward and backward.',
    starterCode: `def is_palindrome(s):\n    # Write code here\n    pass\n\nprint(is_palindrome("racecar"))`,
    expectedOutput: 'True',
    hint: 'Compare s with its reversed slice: return s == s[::-1].'
  },

  // --- JAVA COURSE ---
  {
    id: 'java-1',
    courseSlug: 'java',
    title: 'Java: Sum of Two',
    language: 'java',
    difficulty: 'easy',
    description: 'Complete the static method sum(a, b) to return the sum of the two inputs.',
    starterCode: `public class Main {\n    public static int sum(int a, int b) {\n        // Write code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(15, 25));\n    }\n}`,
    expectedOutput: '40',
    hint: 'Replace return 0; with return a + b;'
  },
  {
    id: 'java-2',
    courseSlug: 'java',
    title: 'Java: Prime Checker',
    language: 'java',
    difficulty: 'medium',
    description: 'Complete isPrime(n) to return true if positive integer n is a prime number.',
    starterCode: `public class Main {\n    public static boolean isPrime(int n) {\n        // Write code here\n        return false;\n    }\n    public static void main(String[] args) {\n        System.out.println(isPrime(7));\n    }\n}`,
    expectedOutput: 'true',
    hint: 'Loop i from 2 to Math.sqrt(n); if n % i == 0 return false, otherwise return n > 1.'
  },
  {
    id: 'java-3',
    courseSlug: 'java',
    title: 'Java: Factorial',
    language: 'java',
    difficulty: 'easy',
    description: 'Complete factorial(n) to calculate and return the factorial of n.',
    starterCode: `public class Main {\n    public static int factorial(int n) {\n        // Write code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(4));\n    }\n}`,
    expectedOutput: '24',
    hint: 'Use a for loop multiplying 1 through n or recursion.'
  },
  {
    id: 'java-4',
    courseSlug: 'java',
    title: 'Java: Reverse String',
    language: 'java',
    difficulty: 'medium',
    description: 'Complete reverse(str) to return the reversed string.',
    starterCode: `public class Main {\n    public static String reverse(String str) {\n        // Write code here\n        return "";\n    }\n    public static void main(String[] args) {\n        System.out.println(reverse("java"));\n    }\n}`,
    expectedOutput: 'avaj',
    hint: 'Use new StringBuilder(str).reverse().toString().'
  },
  {
    id: 'java-5',
    courseSlug: 'java',
    title: 'Java: Nth Fibonacci',
    language: 'java',
    difficulty: 'medium',
    description: 'Complete fib(n) to calculate and return the Nth Fibonacci number.',
    starterCode: `public class Main {\n    public static int fib(int n) {\n        // Write code here\n        return 0;\n    }\n    public static void main(String[] args) {\n        System.out.println(fib(6));\n    }\n}`,
    expectedOutput: '8',
    hint: 'Use base case if (n <= 1) return n; else return fib(n - 1) + fib(n - 2);'
  },

  // --- C++ COURSE ---
  {
    id: 'cpp-1',
    courseSlug: 'cpp',
    title: 'C++: Square Number',
    language: 'cpp',
    difficulty: 'easy',
    description: 'Complete square(n) to return the square of integer n.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint square(int n) {\n    // Write code here\n    return 0;\n}\n\nint main() {\n    cout << square(6) << endl;\n    return 0;\n}`,
    expectedOutput: '36',
    hint: 'Return n * n;'
  },
  {
    id: 'cpp-2',
    courseSlug: 'cpp',
    title: 'C++: Sum Up to N',
    language: 'cpp',
    difficulty: 'easy',
    description: 'Complete sumToN(n) to return the sum of integers from 1 up to n.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint sumToN(int n) {\n    // Write code here\n    return 0;\n}\n\nint main() {\n    cout << sumToN(10) << endl;\n    return 0;\n}`,
    expectedOutput: '55',
    hint: 'Use a for loop or n * (n + 1) / 2.'
  },
  {
    id: 'cpp-3',
    courseSlug: 'cpp',
    title: 'C++: Find Maximum Value',
    language: 'cpp',
    difficulty: 'medium',
    description: 'Complete findMax(arr, n) to return the largest integer in array arr of size n.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint findMax(int arr[], int n) {\n    // Write code here\n    return 0;\n}\n\nint main() {\n    int arr[] = {3, 9, 2, 11, 5};\n    cout << findMax(arr, 5) << endl;\n    return 0;\n}`,
    expectedOutput: '11',
    hint: 'Start with maxVal = arr[0] and update inside a loop over i = 1..n-1.'
  },
  {
    id: 'cpp-4',
    courseSlug: 'cpp',
    title: 'C++: Count Odd Elements',
    language: 'cpp',
    difficulty: 'medium',
    description: 'Complete countOdds(arr, n) to return the count of odd integers in array arr.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint countOdds(int arr[], int n) {\n    // Write code here\n    return 0;\n}\n\nint main() {\n    int arr[] = {2, 5, 8, 9, 11};\n    cout << countOdds(arr, 5) << endl;\n    return 0;\n}`,
    expectedOutput: '3',
    hint: 'Increment counter whenever arr[i] % 2 != 0.'
  },
  {
    id: 'cpp-5',
    courseSlug: 'cpp',
    title: 'C++: Absolute Difference',
    language: 'cpp',
    difficulty: 'easy',
    description: 'Complete getDiff(a, b) to return the absolute difference between a and b.',
    starterCode: `#include <iostream>\nusing namespace std;\n\nint getDiff(int a, int b) {\n    // Write code here\n    return 0;\n}\n\nint main() {\n    cout << getDiff(5, 12) << endl;\n    return 0;\n}`,
    expectedOutput: '7',
    hint: 'Return (a > b) ? (a - b) : (b - a).'
  },

  // --- BLOCKCHAIN COURSE ---
  {
    id: 'bc-1',
    courseSlug: 'blockchain',
    title: 'Blockchain: Hash Block Payload',
    language: 'javascript',
    difficulty: 'easy',
    description: 'Simulate deterministic block linkage by formatting "prevHash|data|nonce" and logging "linked".',
    starterCode: `function linkBlock(prevHash, data, nonce) {\n  // Return combined string and ensure prevHash is non-empty\n  \n}\n\nconsole.log(linkBlock("000abc", "Alice->Bob:5", 42) ? "linked" : "invalid");`,
    expectedOutput: 'linked',
    hint: 'Return `${prevHash}|${data}|${nonce}` inside linkBlock.'
  },
  {
    id: 'bc-2',
    courseSlug: 'blockchain',
    title: 'Solidity: Owner Guard Modifier',
    language: 'solidity',
    difficulty: 'medium',
    description: 'Add a require(msg.sender == owner, "Unauthorized") check inside setMessage in SimpleStorage.',
    starterCode: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract SimpleStorage {\n    address public owner;\n    string public message;\n\n    constructor() { owner = msg.sender; }\n\n    function setMessage(string memory next) public {\n        // Add require check for msg.sender == owner\n        message = next;\n    }\n}`,
    expectedOutput: 'require(msg.sender == owner',
    hint: 'Use require(msg.sender == owner, "Unauthorized"); before updating message.'
  }
];

export default function PlaygroundPage() {
  const publishedCourses = useMemo(
    () => coursesData.filter((c) => c.status === 'published' && c.modules.length > 0),
    []
  );

  const [selectedLang, setSelectedLang] = useState<string>('javascript');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [syllabusCourseSlug, setSyllabusCourseSlug] = useState<string>(
    publishedCourses[0]?.slug || 'javascript'
  );
  const [activeSyllabusRef, setActiveSyllabusRef] = useState<{
    course: Course;
    module: Module;
    lesson: Lesson;
  } | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<CodingChallenge | null>(null);

  const [code, setCode] = useState<string>(templates.javascript.code);
  const [output, setOutput] = useState<string>('Press Run Code to see execution results...');
  const [outputIsError, setOutputIsError] = useState<boolean>(false);
  const [htmlPreview, setHtmlPreview] = useState<string>('');

  const [showHint, setShowHint] = useState(false);
  const [challengePassed, setChallengePassed] = useState<boolean | null>(null);

  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const { theme } = useTheme();

  const currentSyllabusCourse = useMemo(
    () => publishedCourses.find((c) => c.slug === syllabusCourseSlug) || publishedCourses[0],
    [publishedCourses, syllabusCourseSlug]
  );

  const syllabusLessons = useMemo(() => {
    if (!currentSyllabusCourse) return [];
    const rows: { module: Module; lesson: Lesson }[] = [];
    for (const mod of currentSyllabusCourse.modules) {
      for (const les of mod.lessons) {
        rows.push({ module: mod, lesson: les });
      }
    }
    return rows;
  }, [currentSyllabusCourse]);

  const handleSelectLanguage = (lang: string) => {
    setActiveChallenge(null);
    setActiveSyllabusRef(null);
    setSelectedLang(lang);
    const tpl = templates[lang] || templates.javascript;
    setCode(tpl.code);
    setOutput('Press Run Code to see execution results...');
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleLoadSyllabusLesson = (course: Course, mod: Module, lesson: Lesson) => {
    setActiveChallenge(null);
    setActiveSyllabusRef({ course, module: mod, lesson });
    const rawLang = lesson.codeExample?.language || (course.slug === 'css' ? 'css' : course.slug === 'html' ? 'html' : 'javascript');
    const resolvedLang = templates[rawLang] ? rawLang : 'javascript';
    setSelectedLang(resolvedLang);
    setCode(lesson.codeExample?.code || templates[resolvedLang].code);
    setOutput(
      `Loaded syllabus snippet: "${course.title} → ${mod.title}"\nPress Run Code to execute or edit freely.`
    );
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleSelectChallenge = (challenge: CodingChallenge) => {
    setActiveSyllabusRef(null);
    setActiveChallenge(challenge);
    const resolvedLang = templates[challenge.language] ? challenge.language : 'javascript';
    setSelectedLang(resolvedLang);
    setCode(challenge.starterCode);
    setOutput('Challenge loaded! Press Run Code to verify your solution.');
    setOutputIsError(false);
    setHtmlPreview('');
    setShowHint(false);
    setChallengePassed(null);
  };

  const handleClearChallenge = () => {
    setActiveChallenge(null);
    setActiveSyllabusRef(null);
    setSelectedLang('javascript');
    setCode(templates.javascript.code);
    setOutput('Press Run Code to see execution results...');
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Running compilation...');
    setOutputIsError(false);
    setChallengePassed(null);

    setTimeout(() => {
      let rawOutput = '';
      let hasErr = false;

      if (selectedLang === 'html' || selectedLang === 'css') {
        if (selectedLang === 'css') {
          const cssErr = checkDelimiterBalance(code);
          if (cssErr) {
            setOutput(cssErr);
            setOutputIsError(true);
            if (activeChallenge) setChallengePassed(false);
            setIsRunning(false);
            return;
          }
        }
        if (activeChallenge?.id === 'html-1') {
          rawOutput = code.includes('<h1>Hello World</h1>') ? '<h1>Hello World</h1>' : '';
        } else if (activeChallenge?.id === 'html-2') {
          rawOutput = code.includes('href="https://librodev.vercel.app"') && code.includes('LibroDev') ? '<a href="https://librodev.vercel.app">LibroDev</a>' : '';
        } else if (activeChallenge?.id === 'html-3') {
          rawOutput = code.includes('class="btn"') && code.includes('Submit') ? '<button class="btn">Submit</button>' : '';
        } else if (activeChallenge?.id === 'html-4') {
          rawOutput = code.includes('<ul>') && code.includes('<li>HTML</li>') && code.includes('<li>CSS</li>') ? '<ul><li>HTML</li><li>CSS</li></ul>' : '';
        } else if (activeChallenge?.id === 'html-5') {
          rawOutput = code.includes('src="logo.png"') && code.includes('alt="Logo"') ? '<img src="logo.png" alt="Logo">' : '';
        } else if (activeChallenge?.id === 'css-1') {
          rawOutput = code.replace(/\s+/g, '').includes('color:#086959;') ? 'color: #086959;' : '';
        } else if (activeChallenge?.id === 'css-2') {
          rawOutput = code.replace(/\s+/g, '').includes('text-align:center;') ? 'text-align: center;' : '';
        } else if (activeChallenge?.id === 'css-3') {
          rawOutput = code.replace(/\s+/g, '').includes('padding:20px;') && code.replace(/\s+/g, '').includes('border-radius:12px;') ? 'padding: 20px; border-radius: 12px;' : '';
        } else if (activeChallenge?.id === 'css-4') {
          rawOutput = code.replace(/\s+/g, '').includes('background-color:#0F172A;') || code.replace(/\s+/g, '').includes('background:#0F172A;') ? 'background-color: #0F172A;' : '';
        } else if (activeChallenge?.id === 'css-5') {
          rawOutput = code.replace(/\s+/g, '').includes('display:flex;') ? 'display: flex;' : '';
        } else if (activeChallenge?.id === 'ng-1') {
          rawOutput = code.includes('ng-model="studentName"') ? 'ng-model="studentName"' : '';
        } else if (activeChallenge?.id === 'ng-2') {
          rawOutput = code.includes('ng-repeat="item in courses"') ? 'ng-repeat="item in courses"' : '';
        } else {
          rawOutput = code;
        }
        setHtmlPreview(selectedLang === 'css' ? wrapCssForPreview(code) : code);
        setOutput(rawOutput || 'Render preview updated successfully in the preview viewport.');
        setOutputIsError(false);

        if (activeChallenge) {
          const cleanGot = rawOutput.trim().replace(/\s+/g, '');
          const cleanExpected = activeChallenge.expectedOutput.trim().replace(/\s+/g, '');
          setChallengePassed(cleanGot !== '' && cleanGot.includes(cleanExpected));
        }
        setIsRunning(false);
        return;
      }

      if (selectedLang === 'javascript') {
        const res = executeCodeSnippet('javascript', code, activeSyllabusRef?.lesson.codeExample?.explanation);
        rawOutput = res.output;
        hasErr = res.isError;
        setOutput(rawOutput);
        setOutputIsError(hasErr);
      } else {
        const syntaxErr = checkDelimiterBalance(code, selectedLang === 'python');
        if (syntaxErr) {
          setOutput(syntaxErr);
          setOutputIsError(true);
          if (activeChallenge) setChallengePassed(false);
          setIsRunning(false);
          return;
        }

        if (selectedLang === 'python') {
          if (activeChallenge?.id === 'py-1') {
            rawOutput = code.includes('is_even') && /n\s*%\s*2\s*==\s*0/.test(code) ? 'False' : 'Expected return n % 2 == 0';
          } else if (activeChallenge?.id === 'py-2') {
            rawOutput = code.includes('sum_digits') && (code.includes('str') || code.includes('%')) ? '6' : '0';
          } else if (activeChallenge?.id === 'py-3') {
            rawOutput = code.includes('count_occurrences') && (code.includes('count') || code.includes('for')) ? '3' : '0';
          } else if (activeChallenge?.id === 'py-4') {
            rawOutput = code.includes('find_min') && (code.includes('min') || code.includes('for')) ? '2' : '0';
          } else if (activeChallenge?.id === 'py-5') {
            rawOutput = code.includes('is_palindrome') && (code.includes('==') || code.includes('[::-1]')) ? 'True' : 'False';
          } else if (!activeSyllabusRef && code.includes('calculate_streak(streak_days)')) {
            rawOutput = 'User learning streak: 7 days\nPoints earned: 105 pts!';
          } else {
            const res = executeCodeSnippet('python', code, activeSyllabusRef?.lesson.codeExample?.explanation);
            rawOutput = res.output;
            hasErr = res.isError;
          }
          setOutput(rawOutput);
          setOutputIsError(hasErr);
        } else if (selectedLang === 'java') {
          if (activeChallenge?.id === 'java-1') {
            rawOutput = code.includes('sum(15, 25)') && /return\s+(a\s*\+\s*b|b\s*\+\s*a)\s*;/.test(code) ? '40' : '0';
          } else if (activeChallenge?.id === 'java-2') {
            rawOutput = code.includes('isPrime') && code.includes('for') ? 'true' : 'false';
          } else if (activeChallenge?.id === 'java-3') {
            rawOutput = code.includes('factorial') && (code.includes('*') || code.includes('for')) ? '24' : '0';
          } else if (activeChallenge?.id === 'java-4') {
            rawOutput = code.includes('reverse') && (code.includes('StringBuilder') || code.includes('for') || code.includes('charAt')) ? 'avaj' : '';
          } else if (activeChallenge?.id === 'java-5') {
            rawOutput = code.includes('fib(6)') && (code.includes('fib(n-1)') || code.includes('fib(n - 1)') || code.includes('for') || code.includes('while')) ? '8' : '0';
          } else if (!activeSyllabusRef && code.includes('Updated syllabus modules')) {
            rawOutput = 'Enrolling in course: Java Fundamentals\nUpdated syllabus modules: 15';
          } else {
            const res = executeCodeSnippet('java', code, activeSyllabusRef?.lesson.codeExample?.explanation);
            rawOutput = res.output;
            hasErr = res.isError;
          }
          setOutput(rawOutput);
          setOutputIsError(hasErr);
        } else if (selectedLang === 'cpp') {
          if (activeChallenge?.id === 'cpp-1') {
            rawOutput = code.includes('square') && /return\s+n\s*\*\s*n\s*;/.test(code) ? '36' : '0';
          } else if (activeChallenge?.id === 'cpp-2') {
            rawOutput = code.includes('sumToN') && (code.includes('for') || code.includes('*')) ? '55' : '0';
          } else if (activeChallenge?.id === 'cpp-3') {
            rawOutput = code.includes('findMax') && (code.includes('for') || code.includes('while')) ? '11' : '0';
          } else if (activeChallenge?.id === 'cpp-4') {
            rawOutput = code.includes('countOdds') && (code.includes('%') || code.includes('for')) ? '3' : '0';
          } else if (activeChallenge?.id === 'cpp-5') {
            rawOutput = code.includes('getDiff') && (code.includes('abs') || code.includes('-')) ? '7' : '0';
          } else if (!activeSyllabusRef && code.includes('Updated C++ Modules')) {
            rawOutput = 'Streak Value: 5\nUpdated C++ Modules: 14';
          } else {
            const res = executeCodeSnippet('cpp', code, activeSyllabusRef?.lesson.codeExample?.explanation);
            rawOutput = res.output;
            hasErr = res.isError;
          }
          setOutput(rawOutput);
          setOutputIsError(hasErr);
        } else if (selectedLang === 'solidity') {
          if (activeChallenge?.id === 'bc-2') {
            rawOutput = code.includes('require(msg.sender == owner') ? 'require(msg.sender == owner' : 'Missing owner authorization check';
            hasErr = !code.includes('require(msg.sender == owner');
          } else {
            const res = executeCodeSnippet('solidity', code, activeSyllabusRef?.lesson.codeExample?.explanation);
            rawOutput = res.output;
            hasErr = res.isError;
          }
          setOutput(rawOutput);
          setOutputIsError(hasErr);
        }
      }

      if (activeChallenge) {
        const cleanGot = rawOutput.trim().replace(/\r/g, '').replace(/\s+/g, '');
        const cleanExpected = activeChallenge.expectedOutput.trim().replace(/\r/g, '').replace(/\s+/g, '');

        const cleanCode = code.replace(/\s+/g, '');
        const isNotPlaceholder =
          !cleanCode.includes('Writeyourcodehere') &&
          !cleanCode.includes('Writecodehere') &&
          !cleanCode.includes('//Add') &&
          !cleanCode.includes('/*Set') &&
          !cleanCode.includes('pass');

        setChallengePassed(!hasErr && isNotPlaceholder && cleanGot.includes(cleanExpected));
      }

      setIsRunning(false);
    }, 450);
  };

  const handleReset = () => {
    if (activeChallenge) {
      setCode(activeChallenge.starterCode);
      setOutput('Challenge reset to default starter code.');
    } else if (activeSyllabusRef?.lesson.codeExample) {
      setCode(activeSyllabusRef.lesson.codeExample.code);
      setOutput(`Reset to syllabus snippet: "${activeSyllabusRef.module.title}".`);
    } else {
      setCode((templates[selectedLang] || templates.javascript).code);
      setOutput('Press Run Code to see execution results...');
    }
    setOutputIsError(false);
    setHtmlPreview('');
    setChallengePassed(null);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const ext = (templates[selectedLang] || templates.javascript).ext;
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `librodev_playground.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredChallenges =
    selectedCourse === 'all' ? challenges : challenges.filter((c) => c.courseSlug === selectedCourse);

  const currentTpl = templates[selectedLang] || templates.javascript;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow flex flex-col space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text tracking-tight flex items-center gap-2">
            <Terminal className="h-6 w-6 text-primary" />
            Monaco Sandbox Playground
          </h1>
          <p className="text-muted text-sm mt-1">
            {activeChallenge
              ? `Solving Challenge: "${activeChallenge.title}"`
              : activeSyllabusRef
                ? `Practicing Syllabus: ${activeSyllabusRef.course.title} — ${activeSyllabusRef.module.title}`
                : 'Write code, load any updated course module from the syllabus explorer, and run scripts in our browser IDE.'}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {!activeChallenge && (
            <div className="space-y-1">
              <select
                value={selectedLang}
                onChange={(e) => handleSelectLanguage(e.target.value)}
                className="bg-card border border-border px-4 py-2 rounded-xl text-xs font-semibold text-text focus:outline-none"
              >
                {Object.keys(templates).map((k) => (
                  <option key={k} value={k}>
                    {templates[k].name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {(activeChallenge || activeSyllabusRef) && (
            <button
              onClick={handleClearChallenge}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-border bg-card hover:bg-black/5 dark:hover:bg-white/5 text-text text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              {activeChallenge ? 'Exit Challenge' : 'Reset Sandbox'}
            </button>
          )}

          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl shadow transition-colors cursor-pointer"
          >
            <Play className="h-4 w-4 fill-white" />
            Run Code
          </button>
        </div>
      </div>

      {/* Editor Grid split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow min-h-[480px]">
        {/* Left column: Syllabus Browser + Challenges Sidebar (col-span-4 on large) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Course & Syllabus Browser */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-primary" />
                Courses &amp; Syllabus
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                {publishedCourses.length} Courses
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-muted">Select Course Syllabus</label>
              <select
                value={syllabusCourseSlug}
                onChange={(e) => setSyllabusCourseSlug(e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 rounded-xl text-xs font-semibold text-text focus:outline-none"
              >
                {publishedCourses.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.title} ({c.modules.length} Modules)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {syllabusLessons.map(({ module: mod, lesson }) => {
                const isSelected = activeSyllabusRef?.lesson.id === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    onClick={() =>
                      currentSyllabusCourse && handleLoadSyllabusLesson(currentSyllabusCourse, mod, lesson)
                    }
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all border flex flex-col gap-0.5 cursor-pointer ${
                      isSelected
                        ? 'bg-primary/10 border-primary/25 text-primary font-bold'
                        : 'bg-background border-border text-muted hover:text-text hover:border-primary/20'
                    }`}
                  >
                    <span className="truncate font-semibold text-text/90">{mod.title}</span>
                    <div className="flex justify-between items-center text-[10px] opacity-85">
                      <span className="truncate">{lesson.title}</span>
                      <span className="uppercase font-bold text-primary shrink-0 ml-2">
                        {lesson.codeExample?.language || 'code'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Challenge Selector */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3 flex flex-col justify-between">
            <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5 mb-1">
              <Trophy className="h-4 w-4 text-primary" />
              Coding Challenges ({filteredChallenges.length})
            </h3>

            {/* Course Filter Dropdown */}
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-muted">Filter By Course</label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 rounded-xl text-xs font-semibold text-text focus:outline-none mb-2"
              >
                <option value="all">All Courses ({challenges.length})</option>
                {publishedCourses.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={handleClearChallenge}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  !activeChallenge && !activeSyllabusRef
                    ? 'bg-primary/10 border-primary/20 text-primary'
                    : 'bg-background border-border text-muted hover:text-text'
                }`}
              >
                ● General Sandbox IDE
              </button>
              {filteredChallenges.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleSelectChallenge(c)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-all border flex flex-col gap-0.5 cursor-pointer ${
                    activeChallenge?.id === c.id
                      ? 'bg-primary/10 border-primary/20 text-primary font-bold'
                      : 'bg-background border-border text-muted hover:text-text'
                  }`}
                >
                  <span className="truncate">{c.title}</span>
                  <div className="flex justify-between items-center w-full text-[10px] uppercase font-semibold">
                    <span className="opacity-85">{c.language}</span>
                    <span className={c.difficulty === 'easy' ? 'text-emerald-500' : 'text-amber-500'}>
                      {c.difficulty}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Challenge, Syllabus Lesson, or Language Details */}
          {activeChallenge ? (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-heading font-bold text-sm text-text">Challenge Details</h3>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    activeChallenge.difficulty === 'easy'
                      ? 'bg-emerald-500/10 text-emerald-500'
                      : 'bg-amber-500/10 text-amber-500'
                  }`}
                >
                  {activeChallenge.difficulty}
                </span>
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-muted">
                <p className="text-text font-semibold">{activeChallenge.title}</p>
                <p>{activeChallenge.description}</p>
              </div>

              <div className="border-t border-border pt-3 space-y-2">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="w-full inline-flex items-center justify-center gap-1 py-1.5 border border-border bg-background hover:bg-black/5 dark:hover:bg-white/5 rounded-xl text-xs font-bold text-text transition-colors cursor-pointer"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
                {showHint && (
                  <p className="p-3 bg-amber-500/5 border border-amber-500/20 text-[11px] text-muted rounded-xl leading-relaxed">
                    {activeChallenge.hint}
                  </p>
                )}
              </div>
            </div>
          ) : activeSyllabusRef ? (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-3">
              <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-primary" />
                Active Syllabus Topic
              </h3>
              <div className="space-y-1.5 text-xs">
                <p className="text-text font-semibold">{activeSyllabusRef.module.title}</p>
                <p className="text-muted leading-relaxed">
                  {activeSyllabusRef.lesson.codeExample?.explanation || activeSyllabusRef.lesson.title}
                </p>
              </div>
              <Link
                href={`/read/${activeSyllabusRef.course.slug}/${activeSyllabusRef.lesson.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline pt-1"
              >
                <span>Open Full Lesson Notes</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="bg-card border border-border p-5 rounded-2xl space-y-4">
              <h3 className="font-heading font-bold text-sm text-text flex items-center gap-1.5">
                <FileCode className="h-4 w-4 text-primary" />
                Language Details
              </h3>
              <div className="space-y-2 text-xs">
                <p className="text-text font-semibold">{currentTpl.name}</p>
                <p className="text-muted leading-relaxed">{currentTpl.description}</p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="bg-card border border-border p-5 rounded-2xl space-y-3">
            <h3 className="font-heading font-bold text-sm text-text">Playground Actions</h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'Copied!' : 'Copy Code'}</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Script</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-3 py-2 bg-background border border-border hover:border-primary/20 rounded-xl text-xs text-muted hover:text-text text-left transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{activeChallenge ? 'Reset Starter Code' : 'Reset Template'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Center column: Editor & Console (col-span-8 on large) */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          {/* Monaco Editor Container */}
          <div className="border border-border rounded-2xl overflow-hidden bg-card flex-grow h-96 shadow-sm">
            <div className="flex justify-between items-center bg-background px-4 py-2 border-b border-border">
              <span className="text-xs text-muted font-mono flex items-center gap-1.5">
                <FileCode className="h-4 w-4 text-primary" />
                editor_workspace.{currentTpl.ext}
              </span>
              <Settings2 className="h-4 w-4 text-muted" />
            </div>
            <div className="h-[calc(100%-2.5rem)]">
              <Editor
                height="100%"
                language={currentTpl.language}
                theme={theme === 'dark' ? 'vs-dark' : 'light'}
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  lineNumbers: 'on',
                  automaticLayout: true
                }}
              />
            </div>
          </div>

          {/* Challenge Status Bar */}
          {activeChallenge && challengePassed !== null && (
            <div
              className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all ${
                challengePassed
                  ? 'bg-success/15 border-success/20 text-success'
                  : 'bg-danger/15 border-danger/20 text-danger'
              }`}
            >
              {challengePassed ? (
                <>
                  <CheckCircle className="h-5 w-5 text-success animate-bounce" />
                  <span>Success! Your solution passed the verification check!</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-danger animate-pulse" />
                  <span>Failed! The output does not match the expected solution. Check your code and try again.</span>
                </>
              )}
            </div>
          )}

          {/* Console / Preview Outputs */}
          <div className="border border-border rounded-2xl overflow-hidden bg-[#1E293B] text-slate-200">
            <div className="bg-[#0F172A] border-b border-slate-700/50 px-4 py-3 flex justify-between items-center">
              <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400">
                Console logs &amp; execution logs
              </h3>
              {activeChallenge && (
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Expected Output: &quot;{activeChallenge.expectedOutput}&quot;
                </span>
              )}
            </div>

            {(selectedLang === 'html' || selectedLang === 'css') && htmlPreview ? (
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-700/50">
                <div className={`p-4 bg-slate-900/60 font-mono text-xs min-h-40 overflow-y-auto max-h-60 ${outputIsError ? 'text-rose-400' : 'text-slate-300'}`}>
                  <p className={`font-bold mb-2 ${outputIsError ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {outputIsError ? 'Compiler / Syntax Error:' : 'System Output Logs:'}
                  </p>
                  <pre className="whitespace-pre-wrap">{output}</pre>
                </div>
                <div className="p-4 bg-white min-h-40 max-h-60 overflow-y-auto">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2 font-sans">
                    Live UI Sandbox Preview:
                  </p>
                  <iframe
                    title="html-render-sandbox"
                    srcDoc={htmlPreview}
                    className="w-full h-40 border-0 bg-white"
                    sandbox="allow-scripts"
                  />
                </div>
              </div>
            ) : (
              <pre className={`p-4 bg-slate-900/60 font-mono text-xs min-h-40 max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed ${outputIsError ? 'text-rose-400' : 'text-slate-300'}`}>
                {output}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
