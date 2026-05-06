import { useState } from 'react';
import FileUpload from './components/FileUpload';
import KpiCards from './components/KpiCards';
import DataTable from './components/DataTable';
import RegionSalesChart from './components/RegionSalesChart';
import QuarterlySalesChart from './components/QuarterlySalesChart';
import OperatingProfitChart from './components/OperatingProfitChart';
import { parseExcelFile, computeKpis, groupByRegion, groupBySector, buildQuarterlyTrend } from './utils/excelParser';
import './App.css';

export default function App() {
  const [records, setRecords] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState('');

  async function handleFile(file) {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await parseExcelFile(file);
      setRecords(data);
      setFileName(file.name);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setRecords(null);
    setFileName('');
    setError(null);
  }

  const kpis = records ? computeKpis(records) : null;
  const regionData = records ? groupByRegion(records) : [];
  const sectorData = records ? groupBySector(records) : [];
  const quarterlyData = records ? buildQuarterlyTrend(records) : [];

  return (
    <div className="app">
      <nav className="global-nav">
        <div className="nav-inner">
          <span className="nav-brand">POSCO INTL</span>
          <span className="nav-title">해외법인 분기실적 대시보드</span>
          {records && (
            <button className="btn-dark-utility" onClick={handleReset}>
              새 파일 업로드
            </button>
          )}
        </div>
      </nav>

      <main className="main-content">
        {!records && !loading && (
          <section className="hero-tile">
            <div className="hero-inner">
              <p className="hero-tagline">2026 Quarterly Performance</p>
              <h1 className="hero-display">해외법인 실적 대시보드</h1>
              <p className="hero-sub">엑셀 파일을 업로드하면 표와 차트로 실적을 분석합니다</p>
              <FileUpload onFile={handleFile} />
              {error && <p className="error-msg">{error}</p>}
            </div>
          </section>
        )}

        {loading && (
          <section className="hero-tile">
            <div className="hero-inner">
              <div className="spinner" />
              <p className="loading-text">데이터를 분석하는 중입니다...</p>
            </div>
          </section>
        )}

        {records && (
          <>
            <section className="section-parchment">
              <div className="section-inner">
                <div className="file-badge">
                  <span className="file-icon">📊</span>
                  <span className="file-name">{fileName}</span>
                  <span className="file-count">{records.length}개 법인</span>
                </div>
                <KpiCards kpis={kpis} />
              </div>
            </section>

            <section className="section-white">
              <div className="section-inner">
                <h2 className="section-title">지역별 매출 현황</h2>
                <p className="section-sub">지역별 연간 매출액 및 영업이익 비교 (백만원)</p>
                <RegionSalesChart data={regionData} />
              </div>
            </section>

            <section className="section-dark">
              <div className="section-inner">
                <h2 className="section-title on-dark">분기별 매출 추이</h2>
                <p className="section-sub on-dark">전체 법인 합산 분기별 매출·영업이익 추이 (백만원)</p>
                <QuarterlySalesChart data={quarterlyData} />
              </div>
            </section>

            <section className="section-white">
              <div className="section-inner">
                <h2 className="section-title">사업부문별 영업이익</h2>
                <p className="section-sub">사업부문별 연간 영업이익 합계 (백만원)</p>
                <OperatingProfitChart data={sectorData} />
              </div>
            </section>

            <section className="section-parchment">
              <div className="section-inner">
                <h2 className="section-title">원본 데이터</h2>
                <p className="section-sub">전체 {records.length}개 해외법인 상세 실적 데이터</p>
                <DataTable records={records} />
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>© 2026 POSCO International · 해외법인 분기실적 대시보드</p>
        </div>
      </footer>
    </div>
  );
}
