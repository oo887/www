import React, { useState, useEffect, useCallback } from 'react';
import { Code2, Sparkles, Terminal, RefreshCw, Zap } from 'lucide-react';
import Header from './components/Header';
import { Card } from './components/Card';
import { generatePageDescription } from './services/geminiService';
import { LoadingState } from './types';

const App: React.FC = () => {
  const [aiMessage, setAiMessage] = useState<string>("");
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);

  const fetchGreeting = useCallback(async () => {
    setLoadingState(LoadingState.LOADING);
    try {
      const text = await generatePageDescription();
      setAiMessage(text);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      setAiMessage("暂无法连接到 AI 服务，但这依然是一个美好的开始。");
      setLoadingState(LoadingState.ERROR);
    }
  }, []);

  // Fetch initial greeting on mount
  useEffect(() => {
    fetchGreeting();
  }, [fetchGreeting]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/30 pt-20 pb-12">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <section className="py-20 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium mb-6 animate-fade-in-up">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2"></span>
            Hello World
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 pb-2">
              第一个网页
            </span>
            <span className="block text-3xl sm:text-4xl text-slate-700 mt-2 font-normal">
              The First Web Page
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-10 leading-relaxed">
            这是您构建的第一个基于 React、TypeScript 和 Tailwind CSS 的现代化网页。它不仅仅是一个 HTML 文件，而是一个完整的交互式应用。
          </p>

          <div className="flex justify-center space-x-4">
            <button 
              onClick={fetchGreeting}
              disabled={loadingState === LoadingState.LOADING}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
            >
              {loadingState === LoadingState.LOADING ? (
                 <RefreshCw className="animate-spin -ml-1 mr-2 h-5 w-5" />
              ) : (
                 <Sparkles className="-ml-1 mr-2 h-5 w-5" />
              )}
              {loadingState === LoadingState.LOADING ? "生成中..." : "AI 寄语"}
            </button>
            <a 
              href="https://react.dev" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center px-6 py-3 border border-slate-300 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
            >
              Learn React
            </a>
          </div>
        </section>

        {/* AI Content Section */}
        {aiMessage && (
          <div className="max-w-3xl mx-auto mb-20">
            <div className="bg-white rounded-2xl shadow-xl shadow-indigo-100 overflow-hidden border border-indigo-50">
              <div className="px-6 py-8 sm:p-10 text-center">
                 <div className="flex justify-center mb-4">
                   <div className="p-3 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-full">
                     <Zap className="w-6 h-6 text-indigo-600" />
                   </div>
                 </div>
                 <h3 className="text-xl font-semibold text-slate-900 mb-2">Gemini AI 欢迎致辞</h3>
                 <p className="text-2xl font-light text-slate-700 italic">
                   "{aiMessage}"
                 </p>
              </div>
            </div>
          </div>
        )}

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="about">
          <Card 
            title="结构 (HTML)" 
            icon={<Code2 className="w-6 h-6" />}
          >
            使用 JSX 语法构建语义化的页面结构。React 组件让代码不仅可复用，而且逻辑清晰，易于维护。
          </Card>
          
          <Card 
            title="样式 (Tailwind)" 
            icon={<Sparkles className="w-6 h-6" />}
          >
            不再需要单独的 CSS 文件。Tailwind CSS 提供了原子类，让我们在 HTML 中直接快速构建美观、响应式的界面。
          </Card>
          
          <Card 
            title="逻辑 (TypeScript)" 
            icon={<Terminal className="w-6 h-6" />}
          >
            强类型系统为您的代码保驾护航。结合 React Hooks，我们可以轻松管理页面状态和副作用。
          </Card>
        </div>

        <footer className="mt-20 border-t border-slate-200 pt-8 text-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} First Web Page Project. Powered by React & Google Gemini.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;