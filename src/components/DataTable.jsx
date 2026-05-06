import { useState, useMemo } from 'react';
import './DataTable.css';

const SECTORS = ['전체'];
const REGIONS = ['전체'];
const GRADES = ['전체'];

const NUM_COLS = ['Q1매출','Q2매출','Q3매출','Q4매출','연매출','Q1영업이익','Q2영업이익','Q3영업이익','Q4영업이익','연영업이익'];

function fmtNum(v) {
  if (!v && v !== 0) return '-';
  return v.toLocaleString();
}

export default function DataTable({ records }) {
  const [search, setSearch] = useState('');
  const [sector, setSector] = useState('전체');
  const [region, setRegion] = useState('전체');
  const [grade, setGrade] = useState('전체');
  const [sortCol, setSortCol] = useState('연매출');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 20;

  const sectors = useMemo(() => ['전체', ...new Set(records.map(r => r.사업부문))], [records]);
  const regions = useMemo(() => ['전체', ...new Set(records.map(r => r.지역))], [records]);
  const grades = useMemo(() => ['전체', ...new Set(records.map(r => r.투자등급)).values()].filter(Boolean), [records]);

  const filtered = useMemo(() => {
    let rows = records;
    if (sector !== '전체') rows = rows.filter(r => r.사업부문 === sector);
    if (region !== '전체') rows = rows.filter(r => r.지역 === region);
    if (grade !== '전체') rows = rows.filter(r => r.투자등급 === grade);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      rows = rows.filter(r =>
        r.법인명.toLowerCase().includes(q) ||
        r.국가.toLowerCase().includes(q) ||
        r.법인코드.toLowerCase().includes(q) ||
        r.주요제품.toLowerCase().includes(q)
      );
    }
    if (sortCol) {
      rows = [...rows].sort((a, b) => {
        const av = a[sortCol], bv = b[sortCol];
        if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av;
        return sortDir === 'asc'
          ? String(av).localeCompare(String(bv), 'ko')
          : String(bv).localeCompare(String(av), 'ko');
      });
    }
    return rows;
  }, [records, search, sector, region, grade, sortCol, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSort(col) {
    if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortCol(col); setSortDir('desc'); }
    setPage(1);
  }

  function handleFilter() { setPage(1); }

  const sortArrow = col => sortCol === col ? (sortDir === 'asc' ? ' ↑' : ' ↓') : '';

  const COLS = [
    { key: '법인코드', label: '법인코드' },
    { key: '법인명', label: '법인명' },
    { key: '국가', label: '국가' },
    { key: '지역', label: '지역' },
    { key: '사업부문', label: '사업부문' },
    { key: '지분율', label: '지분율(%)' },
    { key: '임직원수', label: '임직원수' },
    { key: 'Q1매출', label: 'Q1매출' },
    { key: 'Q2매출', label: 'Q2매출' },
    { key: 'Q3매출', label: 'Q3매출' },
    { key: 'Q4매출', label: 'Q4매출' },
    { key: '연매출', label: '연매출' },
    { key: 'Q1영업이익', label: 'Q1영업이익' },
    { key: 'Q2영업이익', label: 'Q2영업이익' },
    { key: 'Q3영업이익', label: 'Q3영업이익' },
    { key: 'Q4영업이익', label: 'Q4영업이익' },
    { key: '연영업이익', label: '연영업이익' },
    { key: '투자등급', label: '등급' },
  ];

  return (
    <div className="datatable-wrap">
      <div className="table-controls">
        <div className="search-box">
          <span className="search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.5"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </span>
          <input
            className="search-input"
            type="text"
            placeholder="법인명, 국가, 코드 검색..."
            value={search}
            onChange={e => { setSearch(e.target.value); handleFilter(); }}
          />
          {search && (
            <button className="search-clear" onClick={() => { setSearch(''); handleFilter(); }}>✕</button>
          )}
        </div>
        <div className="filter-row">
          <select className="filter-select" value={region} onChange={e => { setRegion(e.target.value); handleFilter(); }}>
            {regions.map(r => <option key={r}>{r}</option>)}
          </select>
          <select className="filter-select" value={sector} onChange={e => { setSector(e.target.value); handleFilter(); }}>
            {sectors.map(s => <option key={s}>{s}</option>)}
          </select>
          <select className="filter-select" value={grade} onChange={e => { setGrade(e.target.value); handleFilter(); }}>
            {grades.map(g => <option key={g}>{g}</option>)}
          </select>
          <span className="result-count">{filtered.length}건</span>
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              {COLS.map(c => (
                <th
                  key={c.key}
                  className={`th ${NUM_COLS.includes(c.key) ? 'num' : ''} ${sortCol === c.key ? 'sorted' : ''}`}
                  onClick={() => handleSort(c.key)}
                >
                  {c.label}{sortArrow(c.key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.map((r, i) => (
              <tr key={r.법인코드 + i} className="tr">
                <td className="td code">{r.법인코드}</td>
                <td className="td name">{r.법인명}</td>
                <td className="td">{r.국가}</td>
                <td className="td">
                  <span className="badge region">{r.지역}</span>
                </td>
                <td className="td">
                  <span className="badge sector">{r.사업부문}</span>
                </td>
                <td className="td num">{r.지분율}%</td>
                <td className="td num">{r.임직원수.toLocaleString()}</td>
                <td className="td num">{fmtNum(r.Q1매출)}</td>
                <td className="td num">{fmtNum(r.Q2매출)}</td>
                <td className="td num">{fmtNum(r.Q3매출)}</td>
                <td className="td num">{fmtNum(r.Q4매출)}</td>
                <td className="td num bold">{fmtNum(r.연매출)}</td>
                <td className="td num">{fmtNum(r.Q1영업이익)}</td>
                <td className="td num">{fmtNum(r.Q2영업이익)}</td>
                <td className="td num">{fmtNum(r.Q3영업이익)}</td>
                <td className="td num">{fmtNum(r.Q4영업이익)}</td>
                <td className="td num bold">{fmtNum(r.연영업이익)}</td>
                <td className="td">
                  <span className={`grade grade-${r.투자등급?.replace('+','p').replace('-','m')}`}>{r.투자등급}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            ‹ 이전
          </button>
          <span className="page-info">{page} / {totalPages}</span>
          <button
            className="page-btn"
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            다음 ›
          </button>
        </div>
      )}
    </div>
  );
}
