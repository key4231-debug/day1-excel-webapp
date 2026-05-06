import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './Chart.css';

const fmt = v => {
  if (v >= 1e6) return `${(v/1e4).toFixed(0)}억`;
  if (v >= 1e4) return `${(v/1e4).toFixed(1)}억`;
  return `${(v/1e4).toFixed(1)}억`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-title">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {(p.value).toLocaleString()}백만원
        </p>
      ))}
    </div>
  );
};

export default function RegionSalesChart({ data }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={360}>
        <BarChart data={data} margin={{ top: 8, right: 24, left: 24, bottom: 8 }} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
          <XAxis
            dataKey="지역"
            tick={{ fontSize: 13, fill: '#7a7a7a', fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={fmt}
            tick={{ fontSize: 12, fill: '#7a7a7a', fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,102,204,0.04)' }} />
          <Legend
            wrapperStyle={{ fontSize: 13, paddingTop: 16, fontFamily: 'inherit' }}
            iconType="circle"
            iconSize={8}
          />
          <Bar dataKey="매출" name="연간 매출" fill="#0066cc" radius={[6, 6, 0, 0]} />
          <Bar dataKey="영업이익" name="영업이익" fill="#34aadc" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
