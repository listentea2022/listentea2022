import React, { useState } from 'react';
import { HashRouter } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import StrategyDeck from './components/StrategyDeck';
import ProfitSimulator from './components/ProfitSimulator';
import Roadmap from './components/Roadmap';
import RiskAssessment from './components/RiskAssessment';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard setCurrentView={setCurrentView} />;
      case AppView.STRATEGY:
        return <StrategyDeck />;
      case AppView.SIMULATOR:
        return <ProfitSimulator />;
      case AppView.ROADMAP:
        return <Roadmap />;
      case AppView.RISK:
        return <RiskAssessment />;
      default:
        return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <HashRouter>
      <Layout currentView={currentView} setCurrentView={setCurrentView}>
        {renderView()}
      </Layout>
    </HashRouter>
  );
};

export default App;