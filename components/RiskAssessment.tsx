import React from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle, XCircle, Coins, Scale } from 'lucide-react';

const RiskAssessment: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-4 bg-red-100 rounded-full mb-4">
          <ShieldAlert size={48} className="text-red-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">合规性与法律边界扫描</h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          针对“积分代替资金”的无限层级裂变模型，法律风险主要集中在《禁止传销条例》与虚拟货币监管政策。以下是安全操作指南。
        </p>
      </header>

      {/* Core Risk Analysis: The Points System */}
      <div className="bg-white rounded-xl shadow-lg border border-indigo-100 overflow-hidden">
        <div className="bg-indigo-900 p-6 text-white">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Coins /> 核心焦点：积分系统的合规性 (10级裂变)
          </h3>
          <p className="text-indigo-200 text-sm mt-1">如何让“积分”不被认定为“代币”或“传销资金”？</p>
        </div>
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-red-600 mb-3 flex items-center gap-2"><XCircle size={16}/> 绝对禁区 (死亡线)</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="text-red-500">•</span>
                <span><strong>积分提现：</strong> 任何形式的积分直接兑换人民币，定性为传销资金。</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-500">•</span>
                <span><strong>积分买卖：</strong> 允许会员之间私下交易积分，定性为发币/非法集资。</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-500">•</span>
                <span><strong>门槛费返积分：</strong> 交2万块钱，返2万积分，这叫“变相入门费”。</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-green-600 mb-3 flex items-center gap-2"><CheckCircle size={16}/> 安全路径 (Safe Harbor)</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>定义为“赠予”：</strong> 积分是购买行为的附赠品，而非购买对象。</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>商城内循环：</strong> 积分只能在你的商城里换购商品（米面粮油）。只要商品是真实的，这就属于“促销行为”。</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">•</span>
                <span><strong>税务合规：</strong> 兑换的商品需正常开票纳税，视同销售折扣。</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
            <Scale /> 广告法风险
          </h3>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            由于我们将瓶身作为媒体出售，我们实际上具有了“广告发布者”的身份。
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="bg-yellow-50 p-2 rounded text-yellow-800">
              <strong>经营范围：</strong> 公司执照必须增加“广告设计、制作、代理、发布”。
            </li>
            <li className="bg-yellow-50 p-2 rounded text-yellow-800">
              <strong>内容审核：</strong> 严禁印制虚假医疗、金融理财等高危广告。一旦违规，整批货可能被工商扣押。
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
            <AlertTriangle /> 数据安全风险
          </h3>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            工业4.0定制涉及大量用户地址数据（C2M）。
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="bg-blue-50 p-2 rounded text-blue-800">
              <strong>脱敏处理：</strong> 生产线上的标签打印指令，不应包含用户全名和电话，只保留“地址+订单号”。
            </li>
            <li className="bg-blue-50 p-2 rounded text-blue-800">
              <strong>服务器归属：</strong> 所有用户数据必须存储在中国境内服务器，严禁跨境传输。
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;