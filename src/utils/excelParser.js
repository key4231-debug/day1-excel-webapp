import * as XLSX from 'xlsx';

export function parseExcelFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const rawRows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: null });

        // Find header row (contains 법인코드)
        let headerRowIdx = -1;
        for (let i = 0; i < rawRows.length; i++) {
          if (rawRows[i] && rawRows[i].some(cell => cell && String(cell).includes('법인코드'))) {
            headerRowIdx = i;
            break;
          }
        }
        if (headerRowIdx === -1) throw new Error('헤더 행을 찾을 수 없습니다.');

        const headers = rawRows[headerRowIdx];
        const records = [];

        for (let i = headerRowIdx + 1; i < rawRows.length; i++) {
          const row = rawRows[i];
          if (!row || !row[0]) continue;

          const q1Sales = Number(row[7]) || 0;
          const q2Sales = Number(row[8]) || 0;
          const q3Sales = Number(row[9]) || 0;
          const q4Sales = Number(row[10]) || 0;
          const q1Op = Number(row[12]) || 0;
          const q2Op = Number(row[13]) || 0;
          const q3Op = Number(row[14]) || 0;
          const q4Op = Number(row[15]) || 0;

          records.push({
            법인코드: String(row[0] || ''),
            법인명: String(row[1] || ''),
            국가: String(row[2] || ''),
            지역: String(row[3] || ''),
            사업부문: String(row[4] || ''),
            지분율: Number(row[5]) || 0,
            임직원수: Number(row[6]) || 0,
            Q1매출: q1Sales,
            Q2매출: q2Sales,
            Q3매출: q3Sales,
            Q4매출: q4Sales,
            연매출: q1Sales + q2Sales + q3Sales + q4Sales,
            Q1영업이익: q1Op,
            Q2영업이익: q2Op,
            Q3영업이익: q3Op,
            Q4영업이익: q4Op,
            연영업이익: q1Op + q2Op + q3Op + q4Op,
            주요제품: String(row[17] || ''),
            투자등급: String(row[18] || ''),
          });
        }

        resolve(records);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('파일 읽기 실패'));
    reader.readAsArrayBuffer(file);
  });
}

export function computeKpis(records) {
  const totalSales = records.reduce((s, r) => s + r.연매출, 0);
  const totalOp = records.reduce((s, r) => s + r.연영업이익, 0);
  const totalEmployees = records.reduce((s, r) => s + r.임직원수, 0);
  const opMargin = totalSales > 0 ? (totalOp / totalSales) * 100 : 0;
  const regions = [...new Set(records.map(r => r.지역))].length;
  const sectors = [...new Set(records.map(r => r.사업부문))].length;
  return { totalSales, totalOp, totalEmployees, opMargin, regions, sectors, count: records.length };
}

export function groupByRegion(records) {
  const map = {};
  records.forEach(r => {
    if (!map[r.지역]) map[r.지역] = { 지역: r.지역, 매출: 0, 영업이익: 0 };
    map[r.지역].매출 += r.연매출;
    map[r.지역].영업이익 += r.연영업이익;
  });
  return Object.values(map).sort((a, b) => b.매출 - a.매출);
}

export function groupBySector(records) {
  const map = {};
  records.forEach(r => {
    if (!map[r.사업부문]) map[r.사업부문] = { 사업부문: r.사업부문, 매출: 0, 영업이익: 0 };
    map[r.사업부문].매출 += r.연매출;
    map[r.사업부문].영업이익 += r.연영업이익;
  });
  return Object.values(map).sort((a, b) => b.영업이익 - a.영업이익);
}

export function buildQuarterlyTrend(records) {
  const quarters = ['Q1', 'Q2', 'Q3', 'Q4'];
  return quarters.map(q => ({
    분기: q,
    매출: records.reduce((s, r) => s + (r[`${q}매출`] || 0), 0),
    영업이익: records.reduce((s, r) => s + (r[`${q}영업이익`] || 0), 0),
  }));
}

export function formatAmount(value, unit = '억원') {
  if (unit === '억원') return `${(value / 100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}억`;
  return `${value.toLocaleString()}백만원`;
}
