import React from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function UsageChart({ timestamps }: { timestamps: string[] }): React.JSX.Element {
  const data = timestamps.map((ts, index) => ({
    name: String(index + 1),
    value: index + 1,
    ts,
  }));

  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line dataKey="value" stroke="#1E6A7A" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
