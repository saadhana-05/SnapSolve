import { Terminal, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface TestResult {
  passed: boolean;
  input: string;
  expected: string;
  output: string;
}

interface ConsolePanelProps {
  testResults: TestResult[];
  output: string;
  isRunning: boolean;
}

export function ConsolePanel({ testResults, output, isRunning }: ConsolePanelProps) {
  return (
    <div className="h-64 bg-[#1a1a1a] border-t border-[#2d2d2d] flex flex-col">
      {/* Console Header */}
      <div className="h-10 bg-[#1e1e1e] border-b border-[#2d2d2d] flex items-center px-4 gap-2">
        <Terminal className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-300">Console</span>
      </div>

      {/* Console Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isRunning ? (
          <div className="flex items-center gap-2 text-gray-400">
            <div className="w-4 h-4 border-2 border-[#ffa116] border-t-transparent rounded-full animate-spin" />
            <span>Running tests...</span>
          </div>
        ) : testResults.length > 0 ? (
          <div className="space-y-3">
            {testResults.map((result, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  result.passed
                    ? 'bg-[#00b8a3]/5 border-[#00b8a3]/20'
                    : 'bg-[#ff375f]/5 border-[#ff375f]/20'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {result.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#00b8a3]" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#ff375f]" />
                  )}
                  <span className="text-sm font-medium text-white">
                    Test Case {index + 1}: {result.passed ? 'Passed' : 'Failed'}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <div>
                    <span className="text-gray-400">Input: </span>
                    <span className="text-gray-300 font-mono">{result.input}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Expected: </span>
                    <span className="text-gray-300 font-mono">{result.expected}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Output: </span>
                    <span className={`font-mono ${result.passed ? 'text-[#00b8a3]' : 'text-[#ff375f]'}`}>
                      {result.output}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : output ? (
          <pre className="text-gray-300 font-mono text-sm whitespace-pre-wrap">
            {output}
          </pre>
        ) : (
          <div className="flex items-center gap-2 text-gray-500">
            <AlertCircle className="w-4 h-4" />
            <span>No output yet. Run tests to see results.</span>
          </div>
        )}
      </div>
    </div>
  );
}
