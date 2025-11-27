import { useState } from 'react';
import { CodeEditor } from '@/components/CodeEditor';
import { MermaidViewer } from '@/components/MermaidViewer';

const defaultMermaidCode = `flowchart TD

subgraph Round1
A["Group A  
- Team 1  
- Team 2"]

B["Group B  
- Team 3  
- Team 4"]

C["Group C  
- Team 5  
- Team 6"]

D["Group D  
- Team 7  
- Team 8"]
end

subgraph Round2
E["Group E  
(Winner A) vs (Winner B)"]

F["Group F  
(Winner C) vs (Winner D)"]
end

subgraph Final
G["Final Group  
Winner E vs Winner F"]
end

A --> E
B --> E

C --> F
D --> F

E --> G
F --> G`;

const Index = () => {
  const [mermaidCode, setMermaidCode] = useState(defaultMermaidCode);

  return (
    <div className="h-screen w-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-bold text-foreground">
            Mermaid <span className="text-primary">Visualizer</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Create beautiful diagrams with live preview
          </p>
        </div>
      </header>
      
      <main className="flex-1 flex overflow-hidden">
        <div className="w-full md:w-1/2 border-r border-border">
          <CodeEditor value={mermaidCode} onChange={setMermaidCode} />
        </div>
        
        <div className="hidden md:block w-1/2 bg-preview-bg">
          <div className="h-full flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-border bg-card">
              <h2 className="text-lg font-semibold text-foreground">Preview</h2>
            </div>
            <div className="flex-1 overflow-auto">
              <MermaidViewer chart={mermaidCode} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
