import { useState, useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { ChevronDown, Play, Send } from 'lucide-react';

interface EditorPanelProps {
  code: string;
  language: string;
  onCodeChange: (value: string) => void;
  onLanguageChange: (language: string) => void;
  onRunTests: () => void;
  onSubmit: () => void;
}

export function EditorPanel({
  code,
  language,
  onCodeChange,
  onLanguageChange,
  onRunTests,
  onSubmit,
}: EditorPanelProps) {
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const languages = ['python', 'java', 'cpp', 'javascript', 'typescript'];

  const languageLabels: Record<string, string> = {
    python: 'Python',
    java: 'Java',
    cpp: 'C++',
    javascript: 'JavaScript',
    typescript: 'TypeScript',
  };

  return (
    <div className="h-full flex flex-col bg-[#1e1e1e]">
      {/* Editor Header */}
      <div className="h-12 bg-[#1a1a1a] border-b border-[#2d2d2d] flex items-center justify-between px-4">
        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#2d2d2d] rounded-md text-gray-300 hover:bg-[#3d3d3d] transition-colors"
          >
            <span>{languageLabels[language]}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          {showLanguageMenu && (
            <div className="absolute top-full mt-1 left-0 bg-[#2d2d2d] rounded-md shadow-lg border border-[#3d3d3d] py-1 min-w-[140px] z-10">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    onLanguageChange(lang);
                    setShowLanguageMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-gray-300 hover:bg-[#3d3d3d] transition-colors"
                >
                  {languageLabels[lang]}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRunTests}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#2d2d2d] rounded-md text-gray-300 hover:bg-[#3d3d3d] transition-colors"
          >
            <Play className="w-4 h-4" />
            <span className="text-sm">Run Tests</span>
          </button>
          <button
            onClick={onSubmit}
            className="flex items-center gap-2 px-3 py-1.5 bg-[#00b8a3] rounded-md text-white hover:bg-[#00a591] transition-colors"
          >
            <Send className="w-4 h-4" />
            <span className="text-sm font-medium">Submit</span>
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={(value) => onCodeChange(value || '')}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'JetBrains Mono', 'Fira Code', 'Monaco', monospace",
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            wordWrap: 'on',
            lineNumbers: 'on',
            renderLineHighlight: 'all',
            scrollbar: {
              verticalScrollbarSize: 10,
              horizontalScrollbarSize: 10,
            },
          }}
        />
      </div>
    </div>
  );
}



