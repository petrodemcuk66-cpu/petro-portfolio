import { useState } from "react";
import { Terminal } from "lucide-react";

type Tab = 'cpp' | 'python' | 'nextjs';

export default function PlaygroundSection() {
  const [activeTab, setActiveTab] = useState<Tab>('cpp');

  const codeSnippets = {
    cpp: `class ChessPiece {
public:
    virtual bool validateMove(int startSq, int targetSq) = 0;
    virtual ~ChessPiece() = default;
};

class Pawn : public ChessPiece {
public:
    bool validateMove(int startSq, int targetSq) override {
        // Implementation of pawn move validation
        if (targetSq == startSq + 8) return true;
        return false;
    }
};

int main() {
    std::unique_ptr<ChessPiece> pawn = std::make_unique<Pawn>();
    bool isValid = pawn->validateMove(8, 16);
    return 0;
}`,
    python: `import asyncio
from playwright.async_api import async_playwright

async def fetch_catalog_data():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        await page.goto("https://example.com/catalog")
        
        prices = await page.eval_on_selector_all(
            ".price-tag",
            "elements => elements.map(e => e.innerText)"
        )
        
        await browser.close()
        return prices

if __name__ == "__main__":
    asyncio.run(fetch_catalog_data())`,
    nextjs: `export const getServerSideProps = async () => {
  try {
    const res = await fetch('https://api.example.com/v1/metrics');
    const data = await res.json();
    
    return {
      props: {
        metrics: data,
        isLoaded: true
      }
    };
  } catch (error) {
    console.error("Failed to fetch metrics", error);
    return {
      props: {
        metrics: null,
        isLoaded: false
      }
    };
  }
};`
  };

  const getColoredCode = (code: string) => {
    return code.split('\n').map((line, i) => {
      let coloredLine = line
        .replace(/\b(class|public|virtual|import|async|export|const|await|return|if|else|from|def)\b/g, '<span class="text-purple-400">$1</span>')
        .replace(/(["'`])(.*?)(["'`])/g, '<span class="text-emerald-300">$1$2$3</span>')
        .replace(/\b(ChessPiece|Pawn|bool|int|std|unique_ptr|make_unique|fetch_catalog_data|playwright|getServerSideProps|fetch|console)\b/g, '<span class="text-blue-400">$1</span>')
        .replace(/\b(true|false|0|8|16)\b/g, '<span class="text-orange-400">$1</span>');
      
      return (
        <div key={i} className="table-row">
          <span className="table-cell text-right pr-4 text-slate-600 select-none w-8 border-r border-[#1e293b]">{i + 1}</span>
          <span className="table-cell pl-4" dangerouslySetInnerHTML={{ __html: coloredLine }} />
        </div>
      );
    });
  };

  return (
    <section id="playground" className="py-20 lg:py-40 border-t border-[#1e293b] relative z-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12 text-center">Інтерактивний перегляд коду</h2>
        
        <div className="bg-[#0f172a] border border-[#1e293b] rounded-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-[#020617] border-b border-[#1e293b] flex items-center justify-between px-4 overflow-x-auto">
            <div className="flex space-x-1.5 py-4 mr-4 flex-shrink-0">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            
            <div className="flex flex-1">
              <button
                className={`px-6 py-3 font-mono text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'cpp' ? 'border-[#10b981] text-[#10b981] bg-[#1e293b]/30' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                onClick={() => setActiveTab('cpp')}
                data-testid="tab-cpp"
              >
                C++ OOP Engine
              </button>
              <button
                className={`px-6 py-3 font-mono text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'python' ? 'border-[#0ea5e9] text-[#0ea5e9] bg-[#1e293b]/30' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                onClick={() => setActiveTab('python')}
                data-testid="tab-python"
              >
                Python Async Scraper
              </button>
              <button
                className={`px-6 py-3 font-mono text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'nextjs' ? 'border-[#8b5cf6] text-[#8b5cf6] bg-[#1e293b]/30' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                onClick={() => setActiveTab('nextjs')}
                data-testid="tab-nextjs"
              >
                Next.js SSR
              </button>
            </div>
          </div>
          
          {/* Body */}
          <div className="p-6 overflow-x-auto bg-[#020617]/50">
            <pre className="font-mono text-sm leading-relaxed text-slate-300 table w-full">
              {getColoredCode(codeSnippets[activeTab])}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
