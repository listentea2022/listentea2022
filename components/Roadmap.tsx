import React, { useState } from 'react';
import { RoadmapStep } from '../types';
import { INITIAL_ROADMAP } from '../constants';
import { CheckCircle2, Circle, Clock, ArrowDown } from 'lucide-react';

const Roadmap: React.FC = () => {
  const [steps] = useState<RoadmapStep[]>(INITIAL_ROADMAP);

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-gray-900">落地执行路线图</h2>
        <p className="text-gray-500 mt-2">Timeline: Project PureScope (8周冷启动计划)</p>
      </header>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={step.id} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center bg-white ${
                  step.status === 'completed' ? 'border-green-500 text-green-500' :
                  step.status === 'in-progress' ? 'border-blue-500 text-blue-500' :
                  'border-gray-300 text-gray-300'
                }`}>
                  {step.status === 'completed' ? <CheckCircle2 size={16} fill="currentColor" className="text-white" /> : 
                   step.status === 'in-progress' ? <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" /> : 
                   <Circle size={12} />}
                </div>
              </div>

              {/* Content Card */}
              <div className="ml-20 md:ml-0 md:w-1/2 px-4 md:px-12">
                <div className={`bg-white p-6 rounded-xl shadow-sm border hover:shadow-md transition-all relative overflow-hidden group ${
                  step.status === 'in-progress' ? 'border-blue-500 ring-1 ring-blue-100' : 'border-gray-200'
                }`}>
                   {/* Background Decoration */}
                   <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                   
                   <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                        step.status === 'completed' ? 'bg-green-100 text-green-700' :
                        step.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {step.phase}
                      </span>
                      <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                        <Clock size={12} /> {step.date}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {step.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Empty Space for alignment */}
              <div className="hidden md:block md:w-1/2"></div>
            </div>
          ))}
        </div>
        
        {/* End Marker */}
        <div className="absolute left-8 md:left-1/2 bottom-0 transform -translate-x-1/2 translate-y-full pt-4">
            <div className="flex flex-col items-center text-gray-300">
                <ArrowDown size={20} />
                <span className="text-xs mt-1 tracking-widest uppercase">Launch</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;