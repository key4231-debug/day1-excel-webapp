import './KpiCards.css';

function fmt(n) {
  if (n >= 1e8) return `${(n / 1e8).toFixed(1)}조`;
  if (n >= 1e4) return `${(n / 1e4).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}억`;
  return `${n.toLocaleString()}`;
}

const CARDS = [
  { key: 'count',         label: '전체 법인 수',   icon: '🏢', unit: '개',  format: n => n.toLocaleString() },
  { key: 'totalSales',    label: '연간 총 매출',    icon: '📈', unit: '',   format: fmt },
  { key: 'totalOp',       label: '연간 영업이익',   icon: '💰', unit: '',   format: fmt },
  { key: 'opMargin',      label: '영업이익률',      icon: '📌', unit: '%',  format: n => n.toFixed(1) },
  { key: 'totalEmployees',label: '전체 임직원 수',  icon: '👥', unit: '명', format: n => n.toLocaleString() },
  { key: 'regions',       label: '진출 지역 수',    icon: '🌍', unit: '개', format: n => n.toString() },
];

export default function KpiCards({ kpis }) {
  if (!kpis) return null;
  return (
    <div className="kpi-grid">
      {CARDS.map(c => (
        <div key={c.key} className="kpi-card">
          <span className="kpi-icon">{c.icon}</span>
          <p className="kpi-label">{c.label}</p>
          <p className="kpi-value">
            {c.format(kpis[c.key])}
            <span className="kpi-unit">{c.unit}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
