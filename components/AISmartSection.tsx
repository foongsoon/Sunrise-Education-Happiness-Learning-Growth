import React, { useState } from 'react';
import { Sparkles, RefreshCw, ExternalLink } from 'lucide-react';
import { generateSectionContent } from '../services/geminiService';
import { DEFAULT_TEXTS } from '../constants';

interface AISmartSectionProps {
  title: string;
  defaultContentKey?: string;
  context?: string;
  className?: string;
}

const AISmartSection: React.FC<AISmartSectionProps> = ({ 
  title, 
  defaultContentKey, 
  context,
  className = "" 
}) => {
  const [content, setContent] = useState<string>(
    (defaultContentKey && DEFAULT_TEXTS[defaultContentKey]) || "Content loading..."
  );
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState<{ title: string; uri: string }[]>([]);
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateSectionContent(title, context);
    setContent(result.text);
    setSources(result.sources);
    setIsGenerated(true);
    setLoading(false);
  };

  return (
    <div className={`p-6 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 transition-all ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          {title}
          {isGenerated && <Sparkles className="w-4 h-4 text-primary animate-pulse" />}
        </h3>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="text-xs flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-slate-700 dark:text-blue-400 dark:hover:bg-slate-600 transition-colors"
        >
          {loading ? (
            <RefreshCw className="w-3 h-3 animate-spin" />
          ) : (
            <Sparkles className="w-3 h-3" />
          )}
          {isGenerated ? 'Refresh AI' : 'Enhance with AI'}
        </button>
      </div>

      <div className={`prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap ${loading ? 'opacity-50 blur-[1px]' : ''}`}>
        {content}
      </div>

      {sources.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
          <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Sources</p>
          <ul className="flex flex-wrap gap-2">
            {sources.map((source, idx) => (
              <li key={idx}>
                <a 
                  href={source.uri} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs text-blue-500 hover:underline bg-blue-50 dark:bg-slate-700 px-2 py-1 rounded"
                >
                  {source.title} <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AISmartSection;
