
import React, { useEffect, useRef } from 'react';

// Since we're using a CDN, we declare the renderMathInElement function to be available on the window object.
declare global {
    interface Window {
        renderMathInElement: (element: HTMLElement, options: any) => void;
    }
}

interface KatexRendererProps {
  content: string;
}

const KatexRenderer: React.FC<KatexRendererProps> = ({ content }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && window.renderMathInElement) {
      // Basic markdown to HTML conversion
      let htmlContent = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>')     // Italic
        .replace(/`([^`]+)`/g, '<code class="font-jetbrains-mono bg-[#0A0A1A] text-[#00D9FF] px-1 rounded-sm">$1</code>') // Inline code
        .replace(/\n/g, '<br />'); // Newlines

      containerRef.current.innerHTML = htmlContent;

      // Render math
      window.renderMathInElement(containerRef.current, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true },
        ],
        throwOnError: false,
      });
    }
  }, [content]);

  return <div ref={containerRef} className="text-[#B0B0B0] leading-relaxed" />;
};

export default KatexRenderer;
