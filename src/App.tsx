/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  BarChart3,
  Activity,
  Globe,
  Download
} from 'lucide-react';
import { ALL_STOCKS, StockData } from './constants';

type SortKey = keyof StockData | 'bb_pos';

export default function App() {
  // Filter States
  const [search, setSearch] = useState('');
  const [market, setMarket] = useState('');
  const [trend, setTrend] = useState('');
  const [dropFilter, setDropFilter] = useState('');
  const [perFilter, setPerFilter] = useState('');
  const [capFilter, setCapFilter] = useState('');

  // Table States
  const [sortKey, setSortKey] = useState<SortKey>('marketCap');
  const [sortOrder, setSortOrder] = useState<-1 | 1>(-1);
  const [page, setPage] = useState(0);
  const itemsPerPage = 15;

  // Logic: Bollinger Band Position Calculation
  const getBBPct = (stock: StockData) => {
    if (!stock.bbUp || !stock.bbDn || stock.bbUp === stock.bbDn) return null;
    return Math.round(((stock.price - stock.bbDn) / (stock.bbUp - stock.bbDn)) * 100);
  };

  // Logic: Filtering & Sorting
  const processedData = useMemo(() => {
    let result = ALL_STOCKS.filter(stock => {
      const matchesSearch = stock.name.toLowerCase().includes(search.toLowerCase()) || stock.code.includes(search);
      const matchesMarket = market === '' || stock.market === market;
      const matchesTrend = trend === '' || stock.trend === trend;
      
      let matchesDrop = true;
      if (dropFilter) {
        matchesDrop = Math.abs(stock.drop) >= parseFloat(dropFilter);
      }

      let matchesPer = true;
      if (perFilter) {
        if (perFilter === "0-10") matchesPer = stock.per > 0 && stock.per <= 10;
        else if (perFilter === "10-20") matchesPer = stock.per > 10 && stock.per <= 20;
        else if (perFilter === "20-50") matchesPer = stock.per > 20 && stock.per <= 50;
        else if (perFilter === "50+") matchesPer = stock.per > 50;
      }

      let matchesCap = true;
      if (capFilter) {
        matchesCap = stock.marketCap >= parseFloat(capFilter);
      }

      return matchesSearch && matchesMarket && matchesTrend && matchesDrop && matchesPer && matchesCap;
    });

    result.sort((a, b) => {
      let av: any = a[sortKey as keyof StockData];
      let bv: any = b[sortKey as keyof StockData];

      if (sortKey === 'bb_pos') {
        av = getBBPct(a) ?? -999;
        bv = getBBPct(b) ?? -999;
      }

      if (typeof av === 'string') return sortOrder * av.localeCompare(bv, 'ko');
      return sortOrder * (av - bv);
    });

    return result;
  }, [search, market, trend, dropFilter, perFilter, capFilter, sortKey, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(processedData.length / itemsPerPage);
  const paginatedData = processedData.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  // Statistics
  const stats = useMemo(() => {
    const upCount = processedData.filter(s => s.trend === '상승').length;
    const validPer = processedData.filter(s => s.per > 0);
    const avgPer = validPer.length ? (validPer.reduce((sum, s) => sum + s.per, 0) / validPer.length).toFixed(1) : '—';
    const avgDrop = processedData.length ? (processedData.reduce((sum, s) => sum + Math.abs(s.drop), 0) / processedData.length).toFixed(1) : '—';

    return {
      count: processedData.length,
      upCount,
      avgPer,
      avgDrop
    };
  }, [processedData]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortOrder(prev => (prev === 1 ? -1 : 1));
    else {
      setSortKey(key);
      setSortOrder(-1);
    }
  };

  const capLabel = (c: number) => {
    if (c >= 10000) return (c / 10000).toFixed(1) + '조';
    return Math.round(c / 1000) + '천억';
  };

  const downloadCSV = () => {
    const headers = ['종목명', '코드', '시장', '현재가', '고점대비', '시가총액', 'PER', '추세'];
    const rows = processedData.map(s => [
      s.name,
      s.code,
      s.market,
      s.price,
      s.drop,
      s.marketCap,
      s.per,
      s.trend
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `krx_screener_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Globe className="text-accent w-8 h-8" />
            한국 주식 스크리너 Pro
          </h1>
          <p className="text-text-muted mt-2 font-mono text-sm">
            KOSPI · KOSDAQ | 실시간 보조지표 필터링 시스템
          </p>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <button 
            onClick={downloadCSV}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 hover:bg-white/10 border border-border transition-colors text-accent cursor-pointer"
          >
            <Download size={14} />
            CSV 다운로드
          </button>
          <span className="px-3 py-1 rounded-full text-xs font-medium border border-border text-text-muted">
            Snapshot Data
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
            총 {ALL_STOCKS.length}개 종목
          </span>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: '필터 결과', value: stats.count.toLocaleString(), sub: '종목', icon: Filter },
          { label: '상승 추세', value: stats.upCount, sub: '종목', icon: TrendingUp, color: 'text-up' },
          { label: '평균 PER', value: stats.avgPer, sub: '배', icon: Activity },
          { label: '평균 고점 하락', value: `-${stats.avgDrop}%`, sub: '', icon: TrendingDown, color: 'text-down' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-alt border border-border p-5 rounded-2xl relative overflow-hidden group"
          >
            <stat.icon className="absolute right-[-10px] bottom-[-10px] w-16 h-16 opacity-5 group-hover:scale-110 transition-transform" />
            <p className="text-xs text-text-dim uppercase tracking-wider font-semibold mb-2">{stat.label}</p>
            <div className="flex items-baseline gap-1">
              <span className={`text-3xl font-mono font-bold ${stat.color || 'text-white'}`}>{stat.value}</span>
              <span className="text-sm text-text-muted">{stat.sub}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Control Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 bg-card/30 p-4 rounded-xl border border-border shadow-2xl backdrop-blur-sm">
        <div className="lg:col-span-2 space-y-1.5">
          <label className="text-[10px] font-bold uppercase tracking-widest text-text-dim">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
            <input 
              type="text" 
              placeholder="종목명 또는 코드..."
              className="w-full bg-bg-alt border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:border-accent outline-none transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {[
          { label: 'Market', val: market, set: setMarket, options: [['', '전체'], ['유가', 'KOSPI'], ['코스닥', 'KOSDAQ']] },
          { label: 'Trend', val: trend, set: setTrend, options: [['', '전체'], ['상승', '상승'], ['하락', '하락']] },
          { label: 'Drop Filter', val: dropFilter, set: setDropFilter, options: [['', '전체'], ['10', '10%이상'], ['20', '20%이상'], ['30', '30%이상']] },
          { label: 'Valuation (PER)', val: perFilter, set: setPerFilter, options: [['', '전체'], ['0-10', '저평가'], ['10-20', '적정'], ['50+', '고평가']] },
        ].map((ctrl, i) => (
          <div key={i} className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-text-dim">{ctrl.label}</label>
            <select 
              className="w-full bg-bg-alt border border-border rounded-lg px-3 py-2 text-sm focus:border-accent outline-none appearance-none cursor-pointer hover:border-border-hover transition-colors"
              value={ctrl.val}
              onChange={(e) => setLanguageFilter(e.target.value, ctrl.set)}
            >
              {ctrl.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        ))}
      </div>

      {/* Table Section */}
      <div className="bg-bg-alt border border-border rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-card/50 text-text-dim uppercase text-[10px] font-bold tracking-widest">
                <SortHeader label="종목명" k="name" current={sortKey} order={sortOrder} onClick={handleSort} />
                <SortHeader label="시장" k="market" current={sortKey} order={sortOrder} onClick={handleSort} />
                <SortHeader label="현재가" k="price" current={sortKey} order={sortOrder} onClick={handleSort} align="right" />
                <SortHeader label="고점대비" k="drop" current={sortKey} order={sortOrder} onClick={handleSort} align="right" />
                <SortHeader label="시가총액" k="marketCap" current={sortKey} order={sortOrder} onClick={handleSort} align="right" />
                <SortHeader label="PER" k="per" current={sortKey} order={sortOrder} onClick={handleSort} align="right" />
                <SortHeader label="추세" k="trend" current={sortKey} order={sortOrder} onClick={handleSort} />
                <th className="px-6 py-4 text-left">볼린저 위치</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {paginatedData.length > 0 ? (
                  paginatedData.map((stock, i) => (
                    <motion.tr 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      key={stock.code}
                      className="border-t border-border hover:bg-card/40 transition-colors group cursor-default"
                    >
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-100 group-hover:text-accent transition-colors">{stock.name}</span>
                          <span className="text-[10px] font-mono text-text-dim uppercase">{stock.code}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${stock.market === '유가' ? 'bg-accent/10 text-accent' : 'bg-warning/10 text-warning'}`}>
                          {stock.market === '유가' ? 'KOSPI' : 'KOSDAQ'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-medium">{stock.price.toLocaleString()}</td>
                      <td className={`px-6 py-4 text-right font-mono font-semibold ${Math.abs(stock.drop) > 20 ? 'text-down' : 'text-warning'}`}>
                        {stock.drop.toFixed(1)}%
                      </td>
                      <td className="px-6 py-4 text-right text-text-muted font-mono">{capLabel(stock.marketCap)}</td>
                      <td className="px-6 py-4 text-right">
                        {stock.per > 0 ? <span className="font-mono">{stock.per.toFixed(1)} <span className="text-[10px]">배</span></span> : <span className="text-text-dim opacity-40">—</span>}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-full w-fit ${stock.trend === '상승' ? 'bg-up/10 text-up' : 'bg-down/10 text-down'}`}>
                          {stock.trend === '상승' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                          {stock.trend}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <BBBar pct={getBBPct(stock)} />
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-20 text-center text-text-dim">
                      <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-10" />
                      조건에 일치하는 종목이 없습니다.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="px-6 py-4 bg-bg-alt/50 border-t border-border flex items-center justify-between">
          <p className="text-xs text-text-dim font-medium">
            Showing <span className="text-gray-300">{Math.min(processedData.length, (page + 1) * itemsPerPage)}</span> of {processedData.length}
          </p>
          <div className="flex gap-2">
            <button 
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
              className="p-2 border border-border rounded-lg hover:bg-card disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex px-3 items-center text-xs font-mono font-bold text-accent">
              {page + 1} / {Math.max(1, totalPages)}
            </div>
            <button 
              disabled={page >= totalPages - 1}
              onClick={() => setPage(page + 1)}
              className="p-2 border border-border rounded-lg hover:bg-card disabled:opacity-30 disabled:hover:bg-transparent transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helpers
function setLanguageFilter(val: string, setter: (v: string) => void) {
  setter(val);
}

function SortHeader({ label, k, current, order, onClick, align = 'left' }: {
  label: string; k: SortKey; current: SortKey; order: number; onClick: (k: SortKey) => void; align?: 'left' | 'right'
}) {
  return (
    <th 
      onClick={() => onClick(k)}
      className={`px-6 py-4 cursor-pointer hover:bg-white/5 transition-colors group ${align === 'right' ? 'text-right' : 'text-left'}`}
    >
      <div className={`flex items-center gap-2 ${align === 'right' ? 'justify-end' : 'justify-start'}`}>
        <span className={current === k ? 'text-accent' : 'group-hover:text-gray-300'}>{label}</span>
        <ArrowUpDown size={12} className={current === k ? 'text-accent' : 'opacity-0 group-hover:opacity-40'} />
      </div>
    </th>
  );
}

function BBBar({ pct }: { pct: number | null }) {
  if (pct === null) return <span className="text-text-dim text-xs">—</span>;
  const clamped = Math.max(0, Math.min(100, pct));
  let color = 'bg-accent';
  if (clamped >= 85) color = 'bg-down';
  else if (clamped >= 60) color = 'bg-warning';
  else if (clamped <= 15) color = 'bg-up';

  return (
    <div className="flex items-center gap-3">
      <div className="w-20 h-1.5 bg-bg rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          className={`h-full ${color}`} 
        />
      </div>
      <span className="text-[10px] font-mono text-text-dim">{pct}%</span>
    </div>
  );
}
