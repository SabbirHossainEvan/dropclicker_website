import {
  profitMarginGauge,
  reportProductsTable,
  reportSummaryStats,
  revenueVsProfitData,
  overviewSeries,
} from '@/data/userReportsData';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchReportSummary() {
  await delay(250);
  return reportSummaryStats;
}

export async function fetchOverviewSeries() {
  await delay(250);
  return overviewSeries;
}

export async function fetchRevenueVsProfit() {
  await delay(250);
  return revenueVsProfitData;
}

export async function fetchProfitMarginGauge() {
  await delay(250);
  return profitMarginGauge;
}

export async function fetchReportProducts() {
  await delay(300);
  return reportProductsTable;
}
