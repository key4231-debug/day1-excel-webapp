import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer
} from 'recharts';
import './Chart.css';

const COLORS = [
  '#0066cc','#34aadc','#5ac8fa','#007aff','#2997ff',
  '#30d158','#34c759','#32ade6','#5e5ce6','#bf5af2',
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-title">{label}</p>
      <p style={{ color: '#0066cc' }}>
        매출: {payload[0]?.payload?.매출?.toLocaleString()}백만원
      </p>
      <p style={{ color: '#34aadc' }}>
        영업이익: {payload[0]?.value?.toLocaleString()}백만원
      </p>
    </div>
  );
};

export default function OperatingProfitChart({ data }) {
  return (
    <div className="chart-wrap">
      <ResponsiveContainer width="100%" height={380}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 8, right: 40, left: 100, bottom: 8 }}
          barCategoryGap="25%"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={v => `${(v/1e4).toFixed(0)}억`}
            tick={{ fontSize: 12, fill: '#7a7a7a', fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="사업부문"
            tick={{ fontSize: 13, fill: '#1d1d1f', fontFamily: 'inherit' }}
            axisLine={false}
            tickLine={false}
            width={95}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,102,204,0.04)' }} />
          <Bar dataKey="영업이익" name="영업이익" radius={[0, 6, 6, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
