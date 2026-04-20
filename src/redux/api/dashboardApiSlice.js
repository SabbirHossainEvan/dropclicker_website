import { apiSlice } from './apiSlice';

export const dashboardApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRevenue: builder.query({
      query: () => '/dashboard/revenue',
      providesTags: ['Dashboard'],
    }),
    getStats: builder.query({
      query: () => '/dashboard/stats',
      providesTags: ['Dashboard'],
    }),
    getGrowthTrend: builder.query({
      query: (period = 'month') => `/dashboard/growth-trend?period=${period}`,
      providesTags: ['Dashboard'],
    }),
    getTopProducts: builder.query({
      query: () => '/dashboard/top-products',
      providesTags: ['Dashboard'],
    }),
    getPlanUsage: builder.query({
      query: () => '/dashboard/plan-usage',
      providesTags: ['Dashboard'],
    }),
    getRecentActivity: builder.query({
      query: () => '/dashboard/recent-activity',
      providesTags: ['Dashboard'],
    }),
  }),
});

export const {
  useGetRevenueQuery,
  useGetStatsQuery,
  useGetGrowthTrendQuery,
  useGetTopProductsQuery,
  useGetPlanUsageQuery,
  useGetRecentActivityQuery,
} = dashboardApiSlice;
