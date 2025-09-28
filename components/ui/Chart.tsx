import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import type { ChartData } from '../../types';

interface ChartComponentProps {
  data: any[]; // Allow more flexible data types for different charts
  type: 'pie' | 'bar' | 'line';
  title: string;
}

const COLORS = ['#58A6FF', '#1F6FEB', '#3FB950', '#F08834', '#A371F7'];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-brand-surface border border-brand-border p-2 rounded-md shadow-lg">
                <p className="label font-semibold">{`${label}`}</p>
                <p className="intro text-brand-primary">{`${payload[0].name}: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};


export const Chart: React.FC<ChartComponentProps> = ({ data, type, title }) => {
  const renderChart = () => {
    switch (type) {
      case 'pie':
        return (
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#161B22',
                borderColor: '#30363D',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
          </PieChart>
        );
      case 'bar':
        return (
          <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <XAxis dataKey="name" stroke="#8B949E" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8B949E" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
            <Tooltip
                cursor={{fill: 'rgba(139, 148, 158, 0.1)'}}
                content={<CustomTooltip />}
            />
            <Bar dataKey="value" name="Percentage" fill="#58A6FF" radius={[4, 4, 0, 0]} />
          </BarChart>
        );
       case 'line':
        return (
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#30363D" />
            <XAxis dataKey="year" stroke="#8B949E" fontSize={12} />
            <YAxis stroke="#8B949E" fontSize={12} domain={['dataMin - 5', 'dataMax + 5']} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="rate" name="USD/INR Exchange Rate" stroke="#58A6FF" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
          </LineChart>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-4 h-80 flex flex-col">
        <h4 className="font-semibold text-brand-text-primary mb-4 text-center">{title}</h4>
        <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
        </ResponsiveContainer>
    </div>
  );
};
