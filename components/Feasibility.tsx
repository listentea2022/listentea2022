import React, { useEffect, useState } from 'react';
import { analyzeBusinessModel } from '../services/geminiService';
import { AiAnalysisResult } from '../types';
import { Loader2, ExternalLink, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const Feasibility: React.FC = () => {
  const [analysis, setAnalysis] = useState<AiAnalysisResult>({
    loading: true,
    content: ''
  });

  const contextInfo = `
    模式名称：顶俏（洗涤用品分销）
    核心产品：洗衣液、洗洁精等（重货、低值、高频）。
    线下模式：
    1. 消费者：买100元变VIP，推荐奖22.5%，复购7.8折。
    2. 核销点：投3000元，零售利润35%，推荐奖高，团队业绩分红。
    3. 工厂店：投2万元，零售利润40%，区域保护，股权激励。
    目标：转为纯线上模式（一件代发/云仓）。
  `;

  const runAnalysis = async () => {
    setAnalysis({ loading: true, content: '' });
    try {
      const result = await analyzeBusinessModel(contextInfo);
      setAnalysis({ loading: false, content: result.text, sources: result.sources });
    } catch (e) {
      setAnalysis({ loading: false, content: '', error: '分析生成失败，请检查 API Key 或网络连接。' });
    }
  };

  useEffect(() => {
    runAnalysis();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">AI 可行性深度分析</h2>
          <p className="text-gray-500">基于 Gemini 2.5 Flash 与 Google 搜索数据</p>
        </div>
        <button 
          onClick={runAnalysis}
          disabled={analysis.loading}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-50"
        >
          {analysis.loading ? <Loader2 className="animate-spin" size={16}/> : <RefreshCw size={16}/>}
          重新分析
        </button>
      </div>

      {analysis.loading ? (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
          <h3 className="text-lg font-medium text-gray-700">正在分析商业模式...</h3>
          <p className="text-gray-400 text-sm mt-2">正在检索“顶俏”相关信息并进行 SWOT 推演</p>
        </div>
      ) : analysis.error ? (
        <div className="bg-red-50 p-6 rounded-xl text-red-700 border border-red-200">
          {analysis.error}
        </div>
      ) : (
        <div className="space-y-6">
           {/* Sources Card */}
           {analysis.sources && analysis.sources.length > 0 && (
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider mb-2">参考来源</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.sources.map((source, idx) => (
                  <a 
                    key={idx}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs bg-white text-blue-600 px-2 py-1 rounded border border-blue-200 hover:underline"
                  >
                    {source.title} <ExternalLink size={10} />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Markdown Content */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 prose prose-slate max-w-none">
            <ReactMarkdown>{analysis.content}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feasibility;
