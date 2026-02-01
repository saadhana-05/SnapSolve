import { useState, useRef } from 'react';
import { Navbar } from '@/app/components/Navbar';
import { ProblemPanel } from '@/app/components/ProblemPanel';
import { EditorPanel } from '@/app/components/EditorPanel';
import { ConsolePanel } from '@/app/components/ConsolePanel';
import { Toaster, toast } from 'sonner';

// Multiple demo problems
const PROBLEMS = [
  {
    title: 'Two Sum',
    difficulty: 'Easy' as const,
    description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
    constraints: [
      '2 <= nums.length <= 10⁴',
      '-10⁹ <= nums[i] <= 10⁹',
      '-10⁹ <= target <= 10⁹',
      'Only one valid answer exists.',
    ],
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
      },
      {
        input: 'nums = [3,3], target = 6',
        output: '[0,1]',
      },
    ],
    defaultCode: {
      python: '# Write your solution here\ndef twoSum(nums, target):\n    pass\n',
      java: '// Write your solution here\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        \n    }\n}',
      cpp: '// Write your solution here\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        \n    }\n};',
      javascript: '// Write your solution here\nvar twoSum = function(nums, target) {\n    \n};',
      typescript: '// Write your solution here\nfunction twoSum(nums: number[], target: number): number[] {\n    \n}',
    },
  },
  {
    title: 'Reverse Linked List',
    difficulty: 'Easy' as const,
    description: `Given the head of a singly linked list, reverse the list, and return the reversed list.`,
    constraints: [
      'The number of nodes in the list is the range [0, 5000].',
      '-5000 <= Node.val <= 5000',
    ],
    examples: [
      {
        input: 'head = [1,2,3,4,5]',
        output: '[5,4,3,2,1]',
      },
      {
        input: 'head = [1,2]',
        output: '[2,1]',
      },
      {
        input: 'head = []',
        output: '[]',
      },
    ],
    defaultCode: {
      python: '# Write your solution here\ndef reverseList(head):\n    pass\n',
      java: '// Write your solution here\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        \n    }\n}',
      cpp: '// Write your solution here\nclass Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        \n    }\n};',
      javascript: '// Write your solution here\nvar reverseList = function(head) {\n    \n};',
      typescript: '// Write your solution here\nfunction reverseList(head: ListNode | null): ListNode | null {\n    \n}',
    },
  },
  {
    title: 'Valid Parentheses',
    difficulty: 'Easy' as const,
    description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    constraints: [
      '1 <= s.length <= 10⁴',
      's consists of parentheses only \'()[]{}\'.',
    ],
    examples: [
      {
        input: 's = "()"',
        output: 'true',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
      },
      {
        input: 's = "(]"',
        output: 'false',
      },
    ],
    defaultCode: {
      python: '# Write your solution here\ndef isValid(s):\n    pass\n',
      java: '// Write your solution here\nclass Solution {\n    public boolean isValid(String s) {\n        \n    }\n}',
      cpp: '// Write your solution here\nclass Solution {\npublic:\n    bool isValid(string s) {\n        \n    }\n};',
      javascript: '// Write your solution here\nvar isValid = function(s) {\n    \n};',
      typescript: '// Write your solution here\nfunction isValid(s: string): boolean {\n    \n}',
    },
  },
  {
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy' as const,
    description: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.`,
    constraints: [
      'The number of nodes in both lists is in the range [0, 50].',
      '-100 <= Node.val <= 100',
      'Both list1 and list2 are sorted in non-decreasing order.',
    ],
    examples: [
      {
        input: 'list1 = [1,2,4], list2 = [1,3,4]',
        output: '[1,1,2,3,4,4]',
      },
      {
        input: 'list1 = [], list2 = []',
        output: '[]',
      },
      {
        input: 'list1 = [], list2 = [0]',
        output: '[0]',
      },
    ],
    defaultCode: {
      python: '# Write your solution here\ndef mergeTwoLists(list1, list2):\n    pass\n',
      java: '// Write your solution here\nclass Solution {\n    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {\n        \n    }\n}',
      cpp: '// Write your solution here\nclass Solution {\npublic:\n    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {\n        \n    }\n};',
      javascript: '// Write your solution here\nvar mergeTwoLists = function(list1, list2) {\n    \n};',
      typescript: '// Write your solution here\nfunction mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {\n    \n}',
    },
  },
  {
    title: 'Maximum Subarray',
    difficulty: 'Medium' as const,
    description: `Given an integer array nums, find the subarray with the largest sum, and return its sum.`,
    constraints: [
      '1 <= nums.length <= 10⁵',
      '-10⁴ <= nums[i] <= 10⁴',
    ],
    examples: [
      {
        input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        output: '6',
        explanation: 'The subarray [4,-1,2,1] has the largest sum 6.',
      },
      {
        input: 'nums = [1]',
        output: '1',
      },
      {
        input: 'nums = [5,4,-1,7,8]',
        output: '23',
      },
    ],
    defaultCode: {
      python: '# Write your solution here\ndef maxSubArray(nums):\n    pass\n',
      java: '// Write your solution here\nclass Solution {\n    public int maxSubArray(int[] nums) {\n        \n    }\n}',
      cpp: '// Write your solution here\nclass Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        \n    }\n};',
      javascript: '// Write your solution here\nvar maxSubArray = function(nums) {\n    \n};',
      typescript: '// Write your solution here\nfunction maxSubArray(nums: number[]): number {\n    \n}',
    },
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'problems' | 'playground' | 'history'>('problems');
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(PROBLEMS[0].defaultCode.python);
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<any[]>([]);
  const [consoleOutput, setConsoleOutput] = useState('');

  const currentProblem = PROBLEMS[currentProblemIndex];

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage);
    setCode(currentProblem.defaultCode[newLanguage as keyof typeof currentProblem.defaultCode]);
  };

  const handleRunTests = () => {
    setIsRunning(true);
    setConsoleOutput('Running test cases...\n');

    // Simulate test execution
    setTimeout(() => {
      const mockResults = [
        {
          passed: true,
          input: '[2,7,11,15], target = 9',
          expected: '[0,1]',
          output: '[0,1]',
        },
        {
          passed: true,
          input: '[3,2,4], target = 6',
          expected: '[1,2]',
          output: '[1,2]',
        },
        {
          passed: true,
          input: '[3,3], target = 6',
          expected: '[0,1]',
          output: '[0,1]',
        },
      ];

      setTestResults(mockResults);
      setIsRunning(false);
      toast.success('All tests passed!');
    }, 1500);

    // In production:
    // const response = await fetch('/api/run-tests', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ code, language }),
    // });
  };

  const handleSubmit = () => {
    toast.success('Submission accepted! Loading next problem...');
    
    // Move to next problem
    setTimeout(() => {
      const nextIndex = (currentProblemIndex + 1) % PROBLEMS.length;
      setCurrentProblemIndex(nextIndex);
      const nextProblem = PROBLEMS[nextIndex];
      setCode(nextProblem.defaultCode[language as 'python' | 'java' | 'cpp' | 'javascript' | 'typescript']);
      setTestResults([]);
      setConsoleOutput('');
      toast.info(`Problem ${nextIndex + 1} of ${PROBLEMS.length}: ${nextProblem.title}`);
    }, 800);

    // In production:
    // const response = await fetch('/api/submit', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ code, language, problemId: currentProblem.id }),
    // });
  };

  return (
    <div className="h-screen flex flex-col bg-[#0f0f0f]">
      <Toaster position="top-right" theme="dark" />

      {/* Navbar */}
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Problem Description */}
        <div className="w-1/2 border-r border-[#2d2d2d] overflow-hidden">
          <ProblemPanel problem={currentProblem} />
        </div>

        {/* Right Panel - Editor */}
        <div className="w-1/2 flex flex-col">
          <div className="flex-1 overflow-hidden">
            <EditorPanel
              code={code}
              language={language}
              onCodeChange={setCode}
              onLanguageChange={handleLanguageChange}
              onRunTests={handleRunTests}
              onSubmit={handleSubmit}
            />
          </div>

          {/* Console Panel */}
          <ConsolePanel
            testResults={testResults}
            output={consoleOutput}
            isRunning={isRunning}
          />
        </div>
      </div>
    </div>
  );
}