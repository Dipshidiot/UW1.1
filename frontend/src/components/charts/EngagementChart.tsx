import React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function EngagementChart({ count }: { count: number }): React.JSX.Element {
  const data = Array.from({ length: Math.max(count, 1) }, (_, idx) => ({
    name: String(idx + 1),
    engagement: idx + 1,
  }));

  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="engagement" stroke="#2A9D62" fill="#A7E5C6" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
