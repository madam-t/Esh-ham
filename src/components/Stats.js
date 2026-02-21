import React from 'react';
import { TrendingUp, Users, Award, Briefcase } from 'lucide-react';

const Stats = () => {
  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      value: '10+',
      label: 'Years in Business',
      color: 'text-esh-blue-600'
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: '5,000+',
      label: 'Clients Served',
      color: 'text-green-600'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      value: '90%',
      label: 'Client Return Rate',
      color: 'text-purple-600'
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      value: '5',
      label: 'Team Members',
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
        >
          <div className={`${stat.color} flex justify-center mb-3`}>
            {stat.icon}
          </div>
          <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
          <div className="text-gray-600 text-sm">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default Stats;