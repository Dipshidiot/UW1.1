import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function AnomalyChart({ flags }: { flags: string[] }): React.JSX.Element {
  const data = flags.map((flag, index) => ({ name: flag || `f${index + 1}`, score: index + 1 }));
  const safeData = data.length > 0 ? data : [{ name: 'none', score: 0 }];

  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <BarChart data={safeData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="score" fill="#D9895B" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
