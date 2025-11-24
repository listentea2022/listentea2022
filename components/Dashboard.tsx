import React, { useState } from 'react';
import { AppView } from '../types';
import { ArrowRight, Activity, TrendingUp, Store, Users, Target, Megaphone, Cpu, Crown, Network, Rocket, Printer, Share2, Copy, Check } from 'lucide-react';

interface DashboardProps {
  setCurrentView: (view: AppView) => void;
}

const Dashboard: React.FC = ({ setCurrentView }) => {
  const [shareBtnText, setShareBtnText] = useState('分享');
  const [isCopied, setIsCopied] = useState(false);

  const handlePrint = () => {
    // Calls the browser's print dialog, which allows saving as PDF.
    // The CSS @media print styles in index.html ensure a clean report format.
    window.print();
  };

  const handleShare = async () => {
    const url = window.location.href;
    const title = "智洁 (SmartClean) 商业计划书";
    const text = "中国首个“C2M广告网格化”日化生态平台商业计划书";

    // 1. Try Native Share API (Mobile devices / Supported Browsers)
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: text,
          url: url,
        });
        return;
      } catch (error) {
        // User cancelled or share failed, fall back to clipboard
        console.log('Native share unavailable/cancelled', error);
      }
    }

    // 2. Fallback: Copy to Clipboard
    try {
      await navigator.clipboard.writeText(url);
      setShareBtnText('链接已复制');
      setIsCopied(true);
      
      // Reset after 2 seconds
      setTimeout(() => {
        setShareBtnText('分享');
        setIsCopied(false);
      }, 2000);
    } catch (err) {
      alert("复制失败，请手动复制浏览器地址栏链接。");
    }
  };

  return (
    <div className="space-y-6 text-gray-800">
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6 print-hide">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            智洁 (SmartClean) <span className="text-blue-600 font-light mx-2">|</span> 洁盟+ (CleanAlliance)
          </h2>
          <p className="text-gray-600 mt-2 text-lg font-medium">中国首个“C2M广告网格化”日化生态平台</p>
        </div>
        <div className="flex flex-col md:flex-row gap-3">
            <div className="flex gap-2">
              <span className="px-4 py-1.5 bg-indigo-900 text-white rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Rocket size={12} /> Series A
              </span>
              <span className="px-4 py-1.5 bg-green-600 text-white rounded-full text-xs font-bold uppercase tracking-wider">
                Val: ¥500M
              </span>
            </div>
            <div className="flex gap-2 mt-2 md:mt-0">
               <button 
                onClick={handlePrint}
                className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-colors"
               >
                 <Printer size={16} /> 导出 BP (PDF)
               </button>
               <button 
                onClick={handleShare}
                className={`px-4 py-2 text-white rounded-lg text-sm font-bold flex items-center gap-2 transition-colors shadow-sm min-w-[100px] justify-center ${
                  isCopied ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
                }`}
               >
                 {isCopied ? <Check size={16} /> : <Share2 size={16} />}
                 {shareBtnText}
               </button>
            </div>
        </div>
      </header>
      
      {/* Print-only Header (Visible only in PDF/Print) */}
      <div className="hidden print:block mb-8 border-b-2 border-black pb-4">
        <h1 className="text-4xl font-black text-black">智洁 (SmartClean) 商业计划书</h1>
        <p className="text-xl text-gray-600 mt-2">基于“洁盟+”生态的社区网格化介质平台</p>
        <p className="text-sm text-gray-400 mt-4">Confidential | For Investor Review Only</p>
      </div>

      {/* Quick Stats Cards - New Strategy KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 break-inside-avoid">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col hover:shadow-lg transition-shadow group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Crown size={24} />
            </div>
            <span className="text-xs font-bold text-orange-700 uppercase tracking-wide">超级节点</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">城市合伙人</h3>
          <p className="text-sm text-gray-600 mt-2 font-medium">掌握区域广告分发权的“流量地主”。享受管道收益+广告税分成。</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col hover:shadow-lg transition-shadow group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Store size={24} />
            </div>
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wide">终端网络</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">社区节点 (Nodes)</h3>
          <p className="text-sm text-gray-600 mt-2 font-medium">赋能快递站/彩票店。不压货、不销售，只做“展示与核销”。</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col hover:shadow-lg transition-shadow group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Megaphone size={24} />
            </div>
            <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">核心壁垒</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">X 广告计划</h3>
          <p className="text-sm text-gray-600 mt-2 font-medium">瓶身即媒体。C2M定制技术实现“千区千面”广告投放。</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col hover:shadow-lg transition-shadow group">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl group-hover:bg-green-600 group-hover:text-white transition-colors">
              <Users size={24} />
            </div>
            <span className="text-xs font-bold text-green-700 uppercase tracking-wide">社会价值</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900">全民创业</h3>
          <p className="text-sm text-gray-600 mt-2 font-medium">带动 10万+ 实体店主增收，服务 5000万+ 家庭用户。</p>
        </div>
      </div>

      {/* Main Actions - Hidden in Print */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 print-hide">
        <div 
          onClick={() => setCurrentView(AppView.STRATEGY)}
          className="bg-slate-900 rounded-2xl p-8 text-white cursor-pointer hover:shadow-xl hover:shadow-slate-500/20 transition-all transform hover:-translate-y-1 relative overflow-hidden group"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 text-white"><Target /> 商业计划书 (BP)</h3>
            <p className="text-slate-300 mb-6 max-w-md text-sm leading-relaxed font-medium">
              查阅 <strong className="text-white">“洁盟+”</strong> 生态的完整商业闭环。
              <br/>包含：独角兽估值模型、C2M广告逻辑、合伙人期权架构。
            </p>
            <div className="flex items-center font-bold bg-blue-600 hover:bg-blue-500 w-fit px-5 py-3 rounded-xl transition-colors shadow-lg text-sm">
              进入战略指挥室 <ArrowRight size={16} className="ml-2" />
            </div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
            <Rocket size={200} />
          </div>
        </div>

        <div 
          onClick={() => setCurrentView(AppView.SIMULATOR)}
          className="bg-white rounded-2xl p-8 border border-gray-200 cursor-pointer hover:border-blue-400 hover:shadow-xl transition-all group relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-3 flex items-center gap-2"><TrendingUp /> 利润 & 估值演算</h3>
            <p className="text-gray-600 mb-6 text-sm font-medium">
              推演当引入 <span className="text-orange-600 font-bold">X 广告收入</span> 后，如何实现“负成本”运营与指数级利润增长。
            </p>
            <div className="flex items-center text-blue-700 font-bold group-hover:translate-x-2 transition-transform text-sm">
              开始推演 <ArrowRight size={16} className="ml-2" />
            </div>
          </div>
          <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-10 translate-y-10">
            <TrendingUp size={200} />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-1 rounded-xl shadow-lg mt-6 break-inside-avoid">
        <div className="bg-white rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full mt-1">
              <Network className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900">愿景：万物互联的社区新基建</h4>
              <p className="text-sm text-gray-600 mt-1 max-w-2xl">
                智洁不只是清洁品牌，而是利用高频刚需产品构建的“家庭-社区-商家”超级连接器。未来，任何商品都可以通过“洁盟+”节点网络直达家庭终端。
              </p>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Target Market Cap</p>
            <p className="text-2xl font-black text-gray-900">¥100 亿+</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;