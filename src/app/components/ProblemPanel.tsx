interface Example {
  input: string;
  output: string;
  explanation?: string;
}

interface Problem {
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  constraints: string[];
  examples: Example[];
}

interface ProblemPanelProps {
  problem: Problem;
}

export function ProblemPanel({ problem }: ProblemPanelProps) {
  const difficultyColors = {
    Easy: 'text-[#00b8a3] bg-[#00b8a3]/10',
    Medium: 'text-[#ffc01e] bg-[#ffc01e]/10',
    Hard: 'text-[#ff375f] bg-[#ff375f]/10',
  };

  return (
    <div className="h-full overflow-y-auto bg-[#1a1a1a] p-6">
      <div className="max-w-3xl">
        {/* Title and Difficulty */}
        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-2xl text-white">{problem.title}</h1>
          <span
            className={`px-3 py-1 rounded-full text-sm ${
              difficultyColors[problem.difficulty]
            }`}
          >
            {problem.difficulty}
          </span>
        </div>

        {/* Description */}
        <div className="mb-6">
          <p className="text-gray-300 leading-relaxed whitespace-pre-line">
            {problem.description}
          </p>
        </div>

        {/* Examples */}
        <div className="space-y-4 mb-6">
          {problem.examples.map((example, index) => (
            <div
              key={index}
              className="bg-[#262626] rounded-lg p-4 border border-[#3d3d3d]"
            >
              <p className="text-white font-medium mb-2">Example {index + 1}:</p>
              <div className="space-y-2">
                <div>
                  <span className="text-gray-400">Input: </span>
                  <span className="text-white font-mono">{example.input}</span>
                </div>
                <div>
                  <span className="text-gray-400">Output: </span>
                  <span className="text-white font-mono">{example.output}</span>
                </div>
                {example.explanation && (
                  <div>
                    <span className="text-gray-400">Explanation: </span>
                    <span className="text-gray-300">{example.explanation}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Constraints */}
        <div className="mb-6">
          <h3 className="text-white font-medium mb-3">Constraints:</h3>
          <ul className="space-y-2">
            {problem.constraints.map((constraint, index) => (
              <li key={index} className="text-gray-300 font-mono text-sm">
                • {constraint}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
