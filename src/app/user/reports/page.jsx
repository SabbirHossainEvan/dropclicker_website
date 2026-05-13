'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, Download } from 'lucide-react';
import {
  fetchOverviewSeries,
  fetchProfitMarginGauge,
  fetchReportProducts,
  fetchReportSummary,
  fetchRevenueVsProfit,
} from '@/services/userReportsService';
import ReportStatCard from '@/components/user-dashboard/user-reports/ReportStatCard';
import ReportsOverviewChart from '@/components/user-dashboard/user-reports/ReportsOverviewChart';
import RevenueProfitChart from '@/components/user-dashboard/user-reports/RevenueProfitChart';
import ProfitMarginGauge from '@/components/user-dashboard/user-reports/ProfitMarginGauge';
import ProductPerformanceTable from '@/components/user-dashboard/user-reports/ProductPerformanceTable';

export default function ReportsAnalyticsPage() {
  const [stats, setStats] = useState([]);
  const [series, setSeries] = useState({});
  const [revenueProfit, setRevenueProfit] = useState([]);
  const [gauge, setGauge] = useState(null);
  const [rows, setRows] = useState([]);
  const [activeMetric, setActiveMetric] = useState('Margin');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetchReportSummary(),
      fetchOverviewSeries(),
      fetchRevenueVsProfit(),
      fetchProfitMarginGauge(),
      fetchReportProducts(),
    ])
      .then(([summary, overview, revenueVsProfit, gaugeData, products]) => {
        setStats(summary);
        setSeries(overview);
        setRevenueProfit(revenueVsProfit);
        setGauge(gaugeData);
        setRows(products);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-4 pb-20">
      <div className="flex flex-col gap-4 rounded-[18px] border border-[#ece6f6] bg-white p-4 shadow-[0_8px_22px_rgba(37,27,74,0.04)] sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-[#20222a]">Reports &amp; Analytics</h1>
          <p className="mt-1 text-[12px] text-[#8c8794]">
            Comprehensive insights into your business performance
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 rounded-[10px] border border-[#ece4d9] bg-white px-4 py-2.5 text-[12px] font-medium text-[#4e4842] hover:bg-[#faf8f3]">
            <CalendarDays size={14} />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 rounded-[10px] border border-[#ece4d9] bg-white px-4 py-2.5 text-[12px] font-medium text-[#4e4842] hover:bg-[#faf8f3]">
            <Download size={14} />
            Last 30 Days
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <ReportStatCard key={stat.id} stat={stat} />
        ))}
      </div>

      <ReportsOverviewChart
        activeMetric={activeMetric}
        series={series}
        onMetricChange={setActiveMetric}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <RevenueProfitChart data={revenueProfit} />
        <ProfitMarginGauge gauge={gauge} />
      </div>

      <ProductPerformanceTable rows={rows} />
    </div>
  );
}
