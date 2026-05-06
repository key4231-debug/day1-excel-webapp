import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Dot
} from 'recharts';
import './Chart.css';

const fmt = v => {
  if (v >= 1e6) return `${(v/1e4).toFixed(0)}억`;
  return `${(v/1e4).toFixed(0)}억`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-title">{label} 실적</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {p.value.toLocaleString()}백만원
        </p>
      ))}
    </div>
  );
};

export default function QuarterlySalesChart({ data }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={340}>
        <LineChart data={data} margin={{ top: 8, right: 24, left: 24, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" vertical={false} />
          <XAxis
            dataKey="분기"
            tick={{ fontSize: 14, fill: 'rgba(255,255,255,0.7)', fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmt}
            tick={{ fontSize: 12, fill: 'rgba(255,255,255,0.6)', fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.15)' }} />
          <Legend
            wrapperStyle={{ fontSize: 13, paddingTop: 16, fontFamily: 'inherit', color: 'rgba(255,255,255,0.8)' }}
            iconType="circle"
            iconSize={8}
          />
          <Line
            type="monotone"
            dataKey="매출"
            name="분기 매출"
            stroke="#2997ff"
            strokeWidth={2.5}
            dot={{ r: 5, fill: '#2997ff', strokeWidth: 0 }}
            activeDot={{ r: 7, fill: '#2997ff' }}
          />
          <Line
            type="monotone"
            dataKey="영업이익"
            name="영업이익"
            stroke="#30d158"
            strokeWidth={2.5}
            dot={{ r: 5, fill: '#30d158', strokeWidth: 0 }}
            activeDot={{ r: 7, fill: '#30d158' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
