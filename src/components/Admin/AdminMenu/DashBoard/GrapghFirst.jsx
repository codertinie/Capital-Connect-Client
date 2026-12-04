import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const GraphFirst = ({ todays = [], weekly = [], monthly = [] }) => {
  const data = [
    { label: "Today", count: todays.length },
    { label: "This week", count: weekly.length },
    { label: "This month", count: monthly.length },
  ];

  return (
    <div style={{ width: "100%", height: 245 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 8, left: -18, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f6" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#718096", fontSize: 12 }} />
          <YAxis allowDecimals={false} domain={[0, "dataMax + 1"]} tickLine={false} axisLine={false} tick={{ fill: "#718096", fontSize: 12 }} />
          <Tooltip cursor={{ fill: "#f4f7fb" }} />
          <Bar dataKey="count" name="Flights" fill="#245b9e" radius={[6, 6, 0, 0]} maxBarSize={48} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraphFirst;
