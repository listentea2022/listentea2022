import React, { useState, useEffect } from 'react';
import { SimulationConfig, ProfitResult } from '../types';
import { INITIAL_CONFIG } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { DollarSign, Truck, Package, Store, Megaphone, TrendingUp, Users, Crown, Network } from 'lucide-react';

const ProfitSimulator: React.FC = () => {
  const [config, setConfig] = useState<SimulationConfig>(INITIAL_CONFIG);
  const [result, setResult] = useState<ProfitResult | null>(null);

  const calculate = () => {
    // 1. 物理成本
    const physicalCost = config.productCost + config.packagingCost + config.logisticsCost;
    
    // 2. 净成本 (扣除广告收益)
    const netCost = physicalCost - config.adRevenuePerUnit;
    
    // 3. 价格体系
    const factoryPrice = config.retailPrice * (1 - config.factoryDiscountRate / 100); // 超级节点价
    const agentPrice = config.retailPrice * (1 - config.agentDiscountRate / 100);   // 社区节点价

    // 4. 利润计算
    // 总部 -> 超级节点
    const hqProfitPerUnit = factoryPrice - netCost;

    // 超级节点 -> 社区节点 (级差)
    const factoryPartnerProfit = agentPrice - factoryPrice;

    // 社区节点 -> 终端用户
    const agentProfit = config.retailPrice - agentPrice;

    setResult({
      marginPerUnit: parseFloat(hqProfitPerUnit.toFixed(2)),
      roi: netCost <= 0 ? 9999 : parseFloat(((hqProfitPerUnit / netCost) * 100).toFixed(2)),
      breakEvenUnits: netCost <= 0 ? 0 : Math.ceil(100000 / hqProfitPerUnit),
      details: [
        `物理硬成本: ¥${physicalCost.toFixed(2)}`,
        `洁盟+广告补贴: -¥${config.adRevenuePerUnit.toFixed(2)}`,
        `总部实际净成本: ¥${netCost.toFixed(2)}`,
        `--------------------------------`,
        `超级节点(城市): ¥${factoryPrice.toFixed(2)}`,
        `社区节点(网格): ¥${agentPrice.toFixed(2)}`,
        `--------------------------------`,
        `总部单瓶净利: ¥${hqProfitPerUnit.toFixed(2)}`,
        `超级节点躺赚: ¥${factoryPartnerProfit.toFixed(2)}`
      ]
    });
  };

  useEffect(() => {
    calculate();
  }, [config]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  const chartData = [
    { name: '总部成本', value: parseFloat(((config.productCost + config.packagingCost + config.logisticsCost) - config.adRevenuePerUnit).toFixed(2)), fill: '#64748b' },
    { name: '超级节点价', value: parseFloat((config.retailPrice * (1 - config.factoryDiscountRate / 100)).toFixed(2)), fill: '#3b82f6' },
    { name: '社区节点价', value: parseFloat((config.retailPrice * (1 - config.agentDiscountRate / 100)).toFixed(2)), fill: '#8b5cf6' },
    { name: 'C端零售价', value: parseFloat(config.retailPrice.toFixed(2)), fill: '#10b981' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-gray-800">
      {/* Configuration Panel */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Network size={18} className="text-blue-600" /> 洁盟+ 节点体系设定
          </h3>
          <div className="space-y-4">
             <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">智洁终端零售价 (¥)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-500">¥</span>
                <input 
                  type="number" 
                  name="retailPrice" 
                  value={config.retailPrice} 
                  onChange={handleChange} 
                  className="w-full bg-white border border-gray-300 rounded-lg py-2 pl-7 pr-3 font-bold text-gray-900 text-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                 <label className="block text-xs font-medium text-gray-500 mb-1">超级节点折扣(%)</label>
                 <input 
                   type="number" 
                   name="factoryDiscountRate" 
                   value={config.factoryDiscountRate} 
                   onChange={handleChange} 
                   className="w-full bg-white border border-gray-300 rounded p-2 text-gray-900 focus:ring-1 focus:ring-blue-500 outline-none"
                 />
              </div>
              <div>
                 <label className="block text-xs font-medium text-gray-500 mb-1">社区节点折扣(%)</label>
                 <input 
                   type="number" 
                   name="agentDiscountRate" 
                   value={config.agentDiscountRate} 
                   onChange={handleChange} 
                   className="w-full bg-white border border-gray-300 rounded p-2 text-gray-900 focus:ring-1 focus:ring-blue-500 outline-none"
                 />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Megaphone size={18} className="text-orange-500" /> "X" 广告补贴模型
          </h3>
          <div className="space-y-4">
            <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
              <label className="block text-xs font-bold text-orange-800 mb-1">单瓶广告收入 (¥)</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-orange-600">¥</span>
                <input 
                  type="number" 
                  name="adRevenuePerUnit" 
                  value={config.adRevenuePerUnit} 
                  onChange={handleChange} 
                  className="w-full bg-white border border-orange-300 rounded-lg py-2 pl-7 pr-3 font-bold text-xl text-orange-600 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
              <p className="text-[10px] text-orange-700 mt-1">*基于“洁盟+”商家竞价估算</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">产品综合成本</label>
                <input 
                  type="number" 
                  name="productCost" 
                  value={config.productCost} 
                  onChange={handleChange} 
                  className="w-full bg-white border border-gray-300 rounded p-2 text-gray-900 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">干线履约成本</label>
                <input 
                  type="number" 
                  name="logisticsCost" 
                  value={config.logisticsCost} 
                  onChange={handleChange} 
                  className="w-full bg-white border border-gray-300 rounded p-2 text-gray-900 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Panel */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-80 relative">
           <h3 className="font-bold text-gray-900 mb-4">利润分配漏斗 (Per Unit)</h3>
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={chartData} layout="vertical" margin={{ left: 60, right: 30, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                <XAxis type="number" tick={{fill: '#1f2937', fontSize: 12}} />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12, fill: '#1f2937', fontWeight: 500}} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{backgroundColor: '#fff', color: '#111827', borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} 
                  itemStyle={{color: '#111827'}}
                />
                <ReferenceLine x={0} stroke="#9ca3af" />
                <Bar dataKey="value" barSize={32} radius={[0, 4, 4, 0]} label={{ position: 'right', fill: '#111827', fontSize: 13, fontWeight: 'bold', formatter: (val: number) => `¥${val.toFixed(2)}` }} />
             </BarChart>
           </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Crown size={100} />
              </div>
              <h4 className="font-bold mb-6 flex items-center gap-2 text-blue-300 relative z-10">
                <Crown size={18}/> 超级节点 (城市合伙人) 收益模型
              </h4>
              <div className="space-y-5 relative z-10">
                <div className="flex justify-between items-end border-b border-slate-700 pb-2">
                   <div className="flex flex-col">
                      <span className="text-sm text-slate-400">货品管道收益 (年)</span>
                      <span className="text-xs text-slate-600">假设年出货 20万瓶</span>
                   </div>
                   <span className="text-xl font-bold text-white">¥{(200000 * (result?.marginPerUnit || 0) * 0.6).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-end border-b border-slate-700 pb-2">
                   <div className="flex flex-col">
                      <span className="text-sm text-slate-400">广告税分成 (年)</span>
                      <span className="text-xs text-slate-600">20% 区域管理费</span>
                   </div>
                   <span className="text-xl font-bold text-orange-400">¥800,000.00</span>
                </div>
                <div className="flex justify-between items-end pt-2">
                   <span className="text-sm text-slate-300">预计年化回报率 (ROI)</span>
                   <span className="text-2xl font-bold text-green-400">450%</span>
                </div>
              </div>
           </div>

           <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><TrendingUp size={18}/> 总部盈利核心 (Platform)</h4>
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex justify-between items-center bg-gray-50 p-2 rounded">
                   <span>单瓶净赚:</span>
                   <span className="font-bold text-gray-900 text-lg">¥{result?.marginPerUnit.toFixed(2)}</span>
                </li>
                <li className="flex justify-between items-center">
                   <span>广告补贴占比:</span>
                   <span className="font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">
                     {result?.marginPerUnit ? ((config.adRevenuePerUnit / (result.marginPerUnit + Math.abs(config.adRevenuePerUnit))) * 100).toFixed(0) : 0}%
                   </span>
                </li>
                <li className="text-xs text-gray-500 pt-2 border-t border-gray-100 italic leading-relaxed">
                   "洁盟+"模式的核心在于：即使我们把洗洁精免费送，只要瓶子进入了用户厨房，每月的广告费就足以让我们盈利。
                </li>
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfitSimulator;