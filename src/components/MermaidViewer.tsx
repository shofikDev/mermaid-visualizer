import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidViewerProps {
  chart: string;
}

export const MermaidViewer = ({ chart }: MermaidViewerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      securityLevel: 'loose', // Enable click interactions
      themeVariables: {
        primaryColor: '#38bdf8',
        primaryTextColor: '#f0f9ff',
        primaryBorderColor: '#0ea5e9',
        lineColor: '#38bdf8',
        secondaryColor: '#1e293b',
        tertiaryColor: '#0f172a',
        background: '#1e293b',
        mainBkg: '#1e293b',
        secondBkg: '#0f172a',
        textColor: '#f0f9ff',
        fontSize: '16px',
      },
    });
  }, []);

  useEffect(() => {
    if (containerRef.current && chart) {
      containerRef.current.innerHTML = '';
      const uniqueId = `mermaid-${Date.now()}`;
      
      try {
        mermaid.render(uniqueId, chart).then(({ svg }) => {
          if (containerRef.current) {
            containerRef.current.innerHTML = svg;
          }
        });
      } catch (error) {
        console.error('Mermaid rendering error:', error);
        if (containerRef.current) {
          containerRef.current.innerHTML = `<div class="text-destructive p-4">Invalid Mermaid syntax</div>`;
        }
      }
    }
  }, [chart]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full flex items-center justify-center p-8 overflow-auto"
    />
  );
};
