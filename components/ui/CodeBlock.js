'use client';
import { useEffect, useRef } from 'react';
import Prism from 'prismjs';

// Import Prism theme (choose one)
import 'prismjs/themes/prism-tomorrow.css'; // Dark theme
// import 'prismjs/themes/prism-okaidia.css'; // Alternative dark
// import 'prismjs/themes/prism-twilight.css'; // Another dark option

// Import language support
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-scss';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markdown';

// Import Prism plugins for better features
import 'prismjs/plugins/line-numbers/prism-line-numbers.css';
import 'prismjs/plugins/line-numbers/prism-line-numbers';

export default function CodeBlock({ code, language }) {
  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightAllUnder(codeRef.current);
    }
  }, [code, language]);

  return (
    <div ref={codeRef}>
      <pre className={`language-${language} line-numbers`}>
        <code className={`language-${language}`}>
          {code?.trim()}
        </code>
      </pre>
    </div>
  );
}
