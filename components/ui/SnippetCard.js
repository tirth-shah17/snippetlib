'use client';
import { motion } from 'framer-motion';
import { useCopyToClipboard } from '../../lib/usecopyToClipboard';
import { FiCopy, FiCheck } from 'react-icons/fi';
import CodeBlock from './CodeBlock';

export default function SnippetCard({ snippet }) {
  const { copied, copyToClipboard } = useCopyToClipboard();

  return (
    <motion.article 
      className="minimal-card rounded-lg overflow-hidden"
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header */}
      <div className="p-6 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-normal text-white">
            {snippet.title}
          </h3>
          <span className="text-xs text-gray-500 uppercase tracking-wider px-3 py-1 border border-[#333] rounded flex-shrink-0">
            {snippet.language}
          </span>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed">
          {snippet.description}
        </p>
      </div>

      {/* Code Block Container */}
      <div className="px-6 pb-6">
        <div className="relative rounded-lg overflow-hidden border border-[#333] code-container">
          {/* Copy Button */}
          <motion.button
            onClick={() => copyToClipboard(snippet.code)}
            className={`copy-button ${copied ? 'copied' : ''}`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title={copied ? 'Copied!' : 'Copy code'}
          >
            {copied ? (
              <FiCheck className="w-4 h-4" />
            ) : (
              <FiCopy className="w-4 h-4" />
            )}
          </motion.button>
          
          {/* Code Block */}
          <CodeBlock code={snippet.code} language={snippet.language} />
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 flex items-center justify-between border-t border-[#1a1a1a] pt-4">
        <div className="flex gap-3 flex-wrap">
          {snippet.tags.map(tag => (
            <motion.span 
              key={tag} 
              className="text-xs text-gray-500 hover:text-white transition-colors"
              whileHover={{ y: -2 }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
        <span className="text-xs text-gray-600">{snippet.views}</span>
      </div>
    </motion.article>
  );
}
