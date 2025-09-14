import React from "react";
import { ResponsiveContainer, BarChart, XAxis, YAxis, Bar, Tooltip } from "recharts";

export default function StockChart({ data }) {
  // data = [{ bloodGroup: "A+", units: 3 }, ...]
  return (
    <div style={{ width: "100%", height: 220 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="bloodGroup" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="units" fill="#d32f2f" radius={[6,6,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
