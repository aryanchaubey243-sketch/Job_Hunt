
import React from 'react';

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';

const StatusChart = () => {

  const val = [
    { name: 'Jan', Applied: 5 },
    { name: 'Feb', Applied: 7 },
    { name: 'Mar', Applied: 15 },
    { name: 'Apr', Applied: 4 },
    { name: 'June', Applied: 9 },
    { name: 'July', Applied: 25 }
  ];

  return (

    <ResponsiveContainer width="100%" height="100%">

      <AreaChart
        data={val}
        margin={{
          top: 15,
          right: 40,
          left: 2,
          bottom: 5
        }}
      >

        <CartesianGrid
          strokeDasharray="5 5"
          stroke="#94a3b8"
        />

        <XAxis
          dataKey="name"
          tick={{ fill: '#334155', fontSize: 15 }}
          tickLine={false}
          axisLine={{ stroke: '#64748b' }}
        />

        <YAxis
          tick={{ fill: '#334155', fontSize: 15 }}
          tickLine={false}
          axisLine={false}
        />

        <Tooltip
          content={<CustomToolTip />}
          cursor={false}
        />

        <Area
          type="monotone"
          dataKey="Applied"
          stroke="#2563eb"
          strokeWidth={3}
          fill="#60a5fa"
          fillOpacity={0.35}
          activeDot={{
            r: 6,
            fill: '#2563eb'
          }}
        />

      </AreaChart>

    </ResponsiveContainer>

  );
};


const CustomToolTip = ({ active, payload, label }) => {

  if (active && payload && payload.length) {

    return (
      <div className="bg-slate-900 text-white p-3 rounded-lg shadow-lg">

        <p className="font-semibold">{label}</p>

        <p className="text-blue-300">
          Applied: {payload[0].value}
        </p>

      </div>
    );
  }

  return null;
};

export default StatusChart;
