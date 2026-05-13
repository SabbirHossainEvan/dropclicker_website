export const reportSummaryStats = [
  {
    id: 1,
    title: 'Total Revenue',
    value: '£85,420',
    change: '+2.1% vs last period',
    icon: 'BadgeDollarSign',
    iconClassName: 'bg-[#eaf9ef] text-[#22c55e]',
  },
  {
    id: 2,
    title: 'Total Profit',
    value: '£5,420',
    change: '+2.1% vs last period',
    icon: 'Wallet',
    iconClassName: 'bg-[#eaf4ff] text-[#3b82f6]',
  },
  {
    id: 3,
    title: 'Total Orders',
    value: '85,420',
    change: '+2.1% vs last period',
    icon: 'Package',
    iconClassName: 'bg-[#fff3e6] text-[#f59e0b]',
  },
  {
    id: 4,
    title: 'Avg Profit Margin',
    value: '85,420',
    change: '+2.1% vs last period',
    icon: 'ChartColumn',
    iconClassName: 'bg-[#f4eaff] text-[#a855f7]',
  },
];

export const overviewSeries = {
  Revenue: [
    { label: 'Jan', value: 120 },
    { label: 'Feb', value: 260 },
    { label: 'Mar', value: 340 },
    { label: 'Apr', value: 520 },
    { label: 'May', value: 580 },
    { label: 'Jun', value: 740 },
    { label: 'Jul', value: 920 },
  ],
  Profit: [
    { label: 'Jan', value: 40 },
    { label: 'Feb', value: 110 },
    { label: 'Mar', value: 160 },
    { label: 'Apr', value: 220 },
    { label: 'May', value: 310 },
    { label: 'Jun', value: 360 },
    { label: 'Jul', value: 430 },
  ],
  Orders: [
    { label: 'Jan', value: 60 },
    { label: 'Feb', value: 150 },
    { label: 'Mar', value: 230 },
    { label: 'Apr', value: 300 },
    { label: 'May', value: 420 },
    { label: 'Jun', value: 500 },
    { label: 'Jul', value: 610 },
  ],
  Margin: [
    { label: 'Jan', value: 100 },
    { label: 'Feb', value: 230 },
    { label: 'Mar', value: 330 },
    { label: 'Apr', value: 500 },
    { label: 'May', value: 560 },
    { label: 'Jun', value: 720 },
    { label: 'Jul', value: 900 },
  ],
};

export const revenueVsProfitData = [
  { name: 'Product 1', revenue: 48, profit: 16 },
  { name: 'Product 2', revenue: 40, profit: 12 },
  { name: 'Product 3', revenue: 38, profit: 11 },
  { name: 'Product 4', revenue: 25, profit: 8 },
  { name: 'Product 5', revenue: 20, profit: 6 },
];

export const profitMarginGauge = {
  value: 50,
  total: 200,
  note: 'AI Your average profit margin is above industry standard (25%)',
};

export const reportProductsTable = [
  { id: 1, name: 'Wireless Hea...', sales: 1234, revenue: '£45678.00', cost: '£32123.00', profit: '£13555.00', margin: '12%', orders: 852, refunds: 12, category: 'Furniture' },
  { id: 2, name: 'Smart Watch..', sales: 214, revenue: '£45678.00', cost: '£32123.00', profit: '£13555.00', margin: '12%', orders: 852, refunds: 12, category: 'Furniture' },
  { id: 3, name: 'Noise Cance...', sales: 763, revenue: '£23000.00', cost: '£19800.00', profit: '£3200.00', margin: '12%', orders: 540, refunds: 10, category: 'Furniture' },
  { id: 4, name: 'Fitness Track...', sales: 445, revenue: '£18900.00', cost: '£15700.00', profit: '£3200.00', margin: '12%', orders: 390, refunds: 9, category: 'Furniture' },
  { id: 5, name: '4K Drone Expl...', sales: 617, revenue: '£47800.00', cost: '£42000.00', profit: '£5800.00', margin: '12%', orders: 680, refunds: 13, category: 'Furniture' },
  { id: 6, name: 'Wireless Cha...', sales: 890, revenue: '£12000.00', cost: '£9500.00', profit: '£2500.00', margin: '5 August 20..', orders: 300, refunds: 5, category: 'Furniture' },
];
