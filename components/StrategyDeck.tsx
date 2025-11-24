import React, { useState } from 'react';
import { StrategySection } from '../types';
import { INITIAL_STRATEGY } from '../constants';
import { refineStrategyWithAi } from '../services/geminiService';
import { Edit3, Cpu, Save, X, Loader2, Target, Zap, Truck, Store, TrendingUp, Users, Crown } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const StrategyDeck: React.FC = () => {
  const [sections, setSections] = useState<StrategySection[]>(INITIAL_STRATEGY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [userIdea, setUserIdea] = useState('');
  const [isFusing, setIsFusing] = useState(false);

  // Icon mapping helper
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target': return <Target size={24} />;
      case 'Zap': return <Zap size={24} />;
      case 'Truck': return <Truck size={24} />;
      case 'Store': return <Store size={24} />;
      case 'TrendingUp': return <TrendingUp size={24} />;
      case 'Cpu': return <Cpu size={24} />;
      case 'Users': return <Users size={24} />;
      default: return <Target size={24} />;
    }
  };

  const handleFusion = async (sectionId: string) => {
    const section = sections.find(s => s.id === sectionId);
    if (!section || !userIdea.trim()) return;

    setIsFusing(true);
    try {
      const newContent = await refineStrategyWithAi({
        sectionTitle: section.title,
        originalContent: section.content,
        userIdeas: userIdea
      });

      setSections(prev => prev.map(s => 
        s.id === sectionId ? { ...s, content: newContent } : s
      ));
      setEditingId(null);
      setUserIdea('');
    } catch (error) {
      alert("AI 融合失败，请重试");
    } finally {
      setIsFusing(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:justify-between md:items-end border-b border-gray-200 pb-6 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">战略指挥中心 (Strategy)</h2>
          <p className="text-gray-600 mt-2 text-lg">Project: <span className="font-bold text-blue-700">智洁 · 洁盟+ 生态 (SmartClean Alliance+)</span></p>
        </div>
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 border border-blue-100 shadow-sm">
          <Crown size={16} className="text-blue-600" /> 独角兽孵化引擎
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {sections.map((section) => (
          <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-lg">
            {/* Section Header */}
            <div className="bg-gray-50 px-6 py-5 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl shadow-md text-white ${
                  section.id === 'valuation_impact' ? 'bg-indigo-600' : 'bg-blue-600'
                }`}>
                  {getIcon(section.icon)}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
              </div>
              
              {editingId !== section.id && (
                <button 
                  onClick={() => {
                    setEditingId(section.id);
                    setUserIdea('');
                  }}
                  className="text-gray-600 hover:text-blue-700 flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg hover:bg-white border border-transparent hover:border-gray-200 transition-all"
                >
                  <Edit3 size={16} /> <span className="hidden md:inline">编辑 / AI 融合</span>
                </button>
              )}
            </div>

            {/* Content Area */}
            <div className="p-8 bg-white">
              {editingId === section.id ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100 mb-4">
                    <h4 className="text-sm font-bold text-indigo-900 mb-2 flex items-center gap-2">
                      <Cpu size={16} /> 战略修正指令
                    </h4>
                    <p className="text-sm text-indigo-700 leading-relaxed">
                      您正在修改【{section.title}】。请输入您的新想法（如：“增加针对农村市场的下沉策略”、“修改A轮估值逻辑”）。AI 将重新生成该板块的商业计划书内容。
                    </p>
                  </div>
                  
                  <textarea
                    value={userIdea}
                    onChange={(e) => setUserIdea(e.target.value)}
                    placeholder="输入您的战略调整意见..."
                    className="w-full h-48 p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none text-gray-900 text-base shadow-inner bg-gray-50"
                  />
                  
                  <div className="flex justify-end gap-3 pt-2">
                    <button 
                      onClick={() => setEditingId(null)}
                      className="px-6 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                      disabled={isFusing}
                    >
                      取消
                    </button>
                    <button 
                      onClick={() => handleFusion(section.id)}
                      disabled={isFusing || !userIdea.trim()}
                      className="px-8 py-2.5 bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-800 hover:to-indigo-800 text-white rounded-lg text-sm font-bold shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5"
                    >
                      {isFusing ? (
                        <>
                          <Loader2 className="animate-spin" size={18} /> 正在战略重构...
                        </>
                      ) : (
                        <>
                          <Cpu size={18} /> 生成新方案
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="prose prose-slate prose-lg max-w-none">
                  {/* High contrast typography for BP readability */}
                  <div className="text-gray-800 [&>h3]:text-gray-900 [&>h3]:font-black [&>h3]:text-2xl [&>h3]:mt-6 [&>h3]:mb-4 
                                [&>h4]:text-blue-800 [&>h4]:font-bold [&>h4]:text-lg [&>h4]:mt-4 [&>h4]:mb-2
                                [&>ul>li]:text-gray-700 [&>ul>li]:mb-1
                                [&>p]:text-gray-700 [&>p]:leading-relaxed
                                [&>strong]:text-gray-900 [&>strong]:font-bold">
                    <ReactMarkdown>{section.content}</ReactMarkdown>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StrategyDeck;