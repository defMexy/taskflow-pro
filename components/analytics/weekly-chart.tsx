"use client";

import { BarChart, Bar, ResponsiveContainer, Tooltip, Cell } from "recharts";

const DATA = [
  { day: "M", value: 8, active: false },
  { day: "T", value: 12, active: false },
  { day: "W", value: 6, active: false },
  { day: "T", value: 15, active: false },
  { day: "F", value: 10, active: false },
  { day: "S", value: 4, active: false },
  { day: "S", value: 7, active: true },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-strong rounded-lg p-2 border border-white/10 text-xs">
        <span className="text-white font-medium">{payload[0].value} tasks</span>
      </div>
    );
  }
  return null;
};

export function WeeklyChart() {
  return (
    <div>
      <ResponsiveContainer width="100%" height={90}>
        <BarChart data={DATA} margin={{ top: 5, right: 0, bottom: 0, left: 0 }} barCategoryGap="20%">
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {DATA.map((entry, index) => (
              <Cell
                key={index}
                fill={entry.active ? "#8b5cf6" : "rgba(139, 92, 246, 0.25)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex justify-between mt-1.5 px-1">
        {DATA.map((d, i) => (
          <span key={i} className={`text-xs ${d.active ? "text-violet-400" : "text-white/25"}`}>{d.day}</span>
        ))}
      </div>
    </div>
  );
}
