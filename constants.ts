import { RoadmapStep, SimulationConfig, StrategySection } from "./types";

// 战略调整：智洁 (SmartClean) + 洁盟+ (CleanAlliance+) + 节点计划 (Node Plan)
export const INITIAL_CONFIG: SimulationConfig = {
  productCost: 8.50,   // 全品类综合平均成本
  packagingCost: 3.50, // "X" 媒体瓶 + 溯源芯片
  logisticsCost: 1.20, // 节点集运干线成本
  adRevenuePerUnit: 12.00, // 广告收益提升 (洁盟+ X计划，品牌溢价)
  retailPrice: 19.90,   // 极致爆品价 (智洁·全屋净)
  vipEntryFee: 199.00,    // 洁盟会员：购买礼包
  vipCommissionRate: 30, // 会员分享奖
  agentEntryFee: 5000.00, // 社区节点 (Community Node)
  agentDiscountRate: 60, // 4折供货
  factoryEntryFee: 98000.00, // 城市超级节点 (Super Node) - 涨价体现稀缺性
  factoryDiscountRate: 75 // 2.5折供货
};

export const INITIAL_ROADMAP: RoadmapStep[] = [
  {
    id: '1',
    phase: '智洁 1.0',
    title: '工业4.0 C2M 柔性产线',
    description: '完成“X”瓶型开模。打通“订单-工厂-节点”的数据链路，实现瓶身广告千人千面（如：某小区专属瓶）。',
    status: 'completed',
    date: 'Q1 2024'
  },
  {
    id: '2',
    phase: '洁盟+ 启动',
    title: '“百城万点”节点招募',
    description: '启动“节点计划”。前50个城市超级节点作为天使合伙人，赠送原始期权。线下铺设 50,000 个社区提货点。',
    status: 'in-progress',
    date: 'Q2 2024'
  },
  {
    id: '3',
    phase: '生态化反',
    title: '广告X计划上线',
    description: '开放瓶身“X”广告位竞价系统。引入本地生活商家（餐饮、美容、教培）入驻洁盟+，实现广告费覆盖生产成本。',
    status: 'pending',
    date: 'Q3 2024'
  },
  {
    id: '4',
    phase: '全民创业',
    title: '社会化分销裂变',
    description: '激活 C 端会员，人人都是“智洁推荐官”。通过积分商城（非现金）实现无限层级裂变，合规化运作。',
    status: 'pending',
    date: 'Q4 2024'
  },
  {
    id: '5',
    phase: 'IPO 冲刺',
    title: '港股主板上市',
    description: '目标市值 100亿。服务 5000万 家庭，连接 10万 商家。成为中国最大的社区网格化介质平台。',
    status: 'pending',
    date: '2026'
  }
];

export const INITIAL_STRATEGY: StrategySection[] = [
  {
    id: 'valuation_impact',
    title: '独角兽推演：市值与社会价值',
    icon: 'TrendingUp',
    content: `
### 1. 估值模型 (Valuation Model)
我们要做的不是一家洗衣液厂，而是一家**“拥有千万级家庭入口的精准分众传媒”**。

*   **天使轮 (Current)**：估值 **¥5,000万**。核心资产：商业模式 + 供应链系统。
*   **A轮 (Year 1)**：估值 **¥5亿**。里程碑：覆盖 20个城市，拥有 2,000个社区节点。
*   **B轮 (Year 2)**：估值 **¥30亿**。里程碑：日活用户(DAU) 破 100万，广告收入超过产品销售收入。
*   **IPO (Year 3)**：目标市值 **¥100亿+**。

### 2. 社会影响力 (Social Impact)
**“洁盟+” 是一个全民共富计划。**

*   **就业帮扶**：为 **100,000+** 实体店主（快递站、便利店）增加第二份收入（预计每店每年增收 ¥30,000）。
*   **创业孵化**：培养 **1,000+** 位年入百万的“超级节点”合伙人。
*   **消费普惠**：让 **5,000万** 中国家庭用上全球顶级品质、价格仅为超市 1/3 的洗护产品。

### 3. 商业定性
我们是 **Costco (极致供应链)** + **分众传媒 (家庭终端广告)** + **美团 (社区网格)** 的结合体。
`
  },
  {
    id: 'product_concept',
    title: '智洁 (SmartClean)：不仅仅是洗护',
    icon: 'Cpu',
    content: `
### 产品定义：终端媒介
我们的瓶子不是包装，是**“流量接收器”**。

*   **X 符号**：瓶身巨大的 "X" 区域是流动的广告位。用户每使用一次产品（洗衣/洗手），就是一次广告曝光。
*   **C2M 定制**：依托工业 4.0，我们能做到“发往 A 小区的货，印 A 小区楼下火锅店的券”。
*   **极致爆品**：
    *   **引流**：智洁·全效洗衣液 (¥19.9/2kg) —— 击穿底价。
    *   **盈利**：智洁·重油污净 (¥29.9) —— 暴利收割。

### 用户体验
“以前你花 50 块买洗衣液，现在你花 19.9 块，瓶子上还送你 50 块钱的周边商家优惠券。” **这是降维打击。**
`
  },
  {
    id: 'alliance_plus',
    title: '洁盟+ (CleanAlliance+)：节点计划',
    icon: 'Users',
    content: `
### 节点计划 (The Node Plan)
我们将传统的“省代/市代”升级为数字化“节点”。

#### 1. 超级节点 (Super Node / 城市合伙人)
*   **角色**：区域流量操盘手。
*   **权限**：掌握一个城市的“广告分发权”和“货品定价权”。
*   **收益**：
    *   **管道收益**：辖区内每一瓶洗洁精消耗，他赚 ¥1.5。
    *   **广告税**：辖区内所有商家投瓶身广告，他抽 20%。
    *   **期权池**：进入上市前夕的股权激励名单。

#### 2. 社区节点 (Community Node / 网格主)
*   **角色**：毛细血管终端。
*   **形态**：无需开新店，直接赋能现有的快递驿站、彩票店、干洗店。
*   **动作**：只做一件事——**“展示与核销”**。货不做库存，全是引流品。
`
  }
];