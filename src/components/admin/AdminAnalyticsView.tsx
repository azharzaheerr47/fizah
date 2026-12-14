import { useState } from 'react';
import { Calendar, TrendingUp } from 'lucide-react';
import type { AdminSection, AnalyticsOverview } from '../../types/shop';
import { formatOrderStatusLabel, formatPKR } from '../../utils/shopLogic';
import { adminFetch } from './adminApi';

interface AdminAnalyticsViewProps {
  analytics: AnalyticsOverview;
  onAnalyticsUpdated: (next: AnalyticsOverview) => void;
  onSelectSection: (section: AdminSection) => void;
}

export function AdminAnalyticsView({
  analytics,
  onAnalyticsUpdated,
  onSelectSection,
}: AdminAnalyticsViewProps) {
  const [preset, setPreset] = useState<'all' | '7d' | '30d' | '90d' | 'custom'>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [loadingFilter, setLoadingFilter] = useState(false);

  const fetchWithRange = async (fromStr: string, toStr: string) => {
    setLoadingFilter(true);
    try {
      const qs = new URLSearchParams();
      if (fromStr) qs.set('from', fromStr);
      if (toStr) qs.set('to', toStr);
      const { ok, data } = await adminFetch<AnalyticsOverview>(
        `/api/admin/analytics/overview${qs.toString() ? `?${qs.toString()}` : ''}`
      );
      if (ok && typeof data.totalOrders === 'number') {
        onAnalyticsUpdated(data);
      }
    } finally {
      setLoadingFilter(false);
    }
  };

  const handlePresetClick = (nextPreset: 'all' | '7d' | '30d' | '90d') => {
    setPreset(nextPreset);
    if (nextPreset === 'all') {
      setFromDate('');
      setToDate('');
      void fetchWithRange('', '');
      return;
    }
    const days = nextPreset === '7d' ? 7 : nextPreset === '30d' ? 30 : 90;
    const to = new Date();
    const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const f = from.toISOString().slice(0, 10);
    const t = to.toISOString().slice(0, 10);
    setFromDate(f);
    setToDate(t);
    void fetchWithRange(f, t);
  };

  const kpis = [
    { label: 'Total Revenue', value: formatPKR(analytics.totalRevenue) },
    { label: 'Total Orders', value: String(analytics.totalOrders) },
    { label: 'Avg Order Value', value: formatPKR(analytics.averageOrderValue) },
    { label: 'Total Products', value: String(analytics.totalProducts) },
    { label: 'Total Customers', value: String(analytics.totalCustomers) },
    { label: 'Pending / Active', value: String(analytics.pendingOrders) },
    { label: 'Completed Orders', value: String(analytics.completedOrders) },
    { label: 'Cancelled / Refunded', value: String(analytics.cancelledOrders) },
    { label: 'Low Stock Items', value: String(analytics.lowStockProducts) },
    { label: 'Out of Stock', value: String(analytics.outOfStockProducts) },
  ];

  const maxRev = Math.max(1, ...analytics.revenueOverTime.map((d) => d.revenue));
  const maxCatRev = Math.max(1, ...analytics.salesByCategory.map((c) => c.revenue));
  const maxMonthlyRev = Math.max(1, ...analytics.monthlyComparison.map((m) => m.revenue));
  const totalOrdersDist = Math.max(
    1,
    analytics.orderStatusDistribution.reduce((sum, s) => sum + s.count, 0)
  );

  return (
    <div className="space-y-6">
      {/* Date Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EBDCE1] bg-white p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#76546A]">
          <Calendar className="h-4 w-4" />
          <span>Analytics Window</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', '7d', '30d', '90d'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handlePresetClick(p)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                preset === p
                  ? 'bg-[#76546A] text-white'
                  : 'bg-[#F5E6EA] text-[#30262B] hover:bg-[#EBD3DA]'
              }`}
            >
              {p === 'all' ? 'All Time' : `Last ${p.replace('d', ' Days')}`}
            </button>
          ))}
          <input
            type="date"
            value={fromDate}
            aria-label="From date"
            onChange={(e) => {
              setPreset('custom');
              setFromDate(e.target.value);
            }}
            className="rounded-lg border border-[#DFD2D7] bg-[#FFF9F3] px-2.5 py-1 text-xs text-[#30262B]"
          />
          <input
            type="date"
            value={toDate}
            aria-label="To date"
            onChange={(e) => {
              setPreset('custom');
              setToDate(e.target.value);
            }}
            className="rounded-lg border border-[#DFD2D7] bg-[#FFF9F3] px-2.5 py-1 text-xs text-[#30262B]"
          />
          <button
            type="button"
            disabled={loadingFilter}
            onClick={() => void fetchWithRange(fromDate, toDate)}
            className="rounded-full bg-[#30262B] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#493A41] disabled:opacity-50"
          >
            {loadingFilter ? '...' : 'Apply'}
          </button>
        </div>
      </div>

      {/* 10 KPI Cards */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
        {kpis.map((item) => (
          <div key={item.label} className="rounded-xl border border-[#EBDCE1] bg-white p-4">
            <p className="text-[11px] font-medium text-[#5C4A54]">{item.label}</p>
            <p className="mt-1.5 text-xl font-semibold tabular-nums text-[#30262B]">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Revenue Over Time */}
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#30262B]">
              Revenue Over Time
            </h2>
            <TrendingUp className="h-4 w-4 text-[#76546A]" />
          </div>
          {analytics.revenueOverTime.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#5C4A54]">
              No active revenue recorded in this date range yet.
            </p>
          ) : (
            <div className="mt-4">
              <svg
                viewBox="0 0 420 150"
                className="h-40 w-full"
                role="img"
                aria-label="Revenue Over Time Chart"
              >
                {analytics.revenueOverTime.slice(-14).map((pt, idx, arr) => {
                  const barWidth = Math.min(44, Math.max(14, Math.floor(380 / arr.length) - 8));
                  const step = 380 / arr.length;
                  const x = 20 + idx * step + (step - barWidth) / 2;
                  const h = Math.max(6, Math.round((pt.revenue / maxRev) * 105));
                  const y = 122 - h;
                  return (
                    <g key={pt.date}>
                      <rect
                        x={x}
                        y={y}
                        width={barWidth}
                        height={h}
                        rx="4"
                        fill="#C58F9D"
                      />
                      <text
                        x={x + barWidth / 2}
                        y="140"
                        textAnchor="middle"
                        fontSize="8"
                        fill="#5C4A54"
                      >
                        {pt.date.slice(5)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Sales by Category */}
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <h2 className="font-display text-xl font-semibold text-[#30262B]">
            Sales by Category
          </h2>
          {analytics.salesByCategory.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#5C4A54]">
              Category sales will populate as orders are placed.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {analytics.salesByCategory.slice(0, 6).map((cat) => {
                const pct = Math.max(6, Math.round((cat.revenue / maxCatRev) * 100));
                return (
                  <div key={cat.category}>
                    <div className="flex justify-between text-xs text-[#30262B]">
                      <span className="font-medium">{cat.category}</span>
                      <span className="tabular-nums text-[#5C4A54]">
                        {cat.units} pcs · {formatPKR(cat.revenue)}
                      </span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#F5E6EA]">
                      <div
                        className="h-full rounded-full bg-[#76546A]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Order Status Distribution */}
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <h2 className="font-display text-xl font-semibold text-[#30262B]">
            Order Status Distribution
          </h2>
          <div className="mt-4 space-y-2.5">
            {analytics.orderStatusDistribution.map((st) => {
              const pct = Math.round((st.count / totalOrdersDist) * 100);
              return (
                <div key={st.status} className="flex items-center gap-3 text-xs">
                  <span className="w-36 truncate font-medium text-[#30262B]">
                    {formatOrderStatusLabel(st.status)}
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#F5E6EA]">
                    <div
                      className="h-full rounded-full bg-[#C58F9D]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-12 text-right tabular-nums text-[#5C4A54]">
                    {st.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Revenue Comparison */}
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <h2 className="font-display text-xl font-semibold text-[#30262B]">
            Monthly Revenue Comparison
          </h2>
          {analytics.monthlyComparison.length === 0 ? (
            <p className="py-10 text-center text-xs text-[#5C4A54]">
              Monthly comparisons appear after the first order.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {analytics.monthlyComparison.map((m) => (
                <div key={m.month}>
                  <div className="flex justify-between text-xs text-[#30262B]">
                    <span className="font-medium">{m.month}</span>
                    <span className="tabular-nums text-[#5C4A54]">
                      {m.orders} orders · {formatPKR(m.revenue)}
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#DCD2F0]/45">
                    <div
                      className="h-full rounded-full bg-[#76546A]"
                      style={{
                        width: `${Math.max(8, Math.round((m.revenue / maxMonthlyRev) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top Selling & Recent Orders */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#30262B]">
              Top-Selling Products
            </h2>
            <button
              type="button"
              onClick={() => onSelectSection('products')}
              className="text-xs font-medium text-[#76546A] hover:underline"
            >
              Manage Products
            </button>
          </div>
          {analytics.topSellingProducts.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#5C4A54]">
              No product sales yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#F5E6EA] text-xs">
              {analytics.topSellingProducts.map((tp) => (
                <li key={tp.productId} className="flex items-center justify-between py-2.5">
                  <span className="font-medium text-[#30262B]">{tp.name}</span>
                  <span className="tabular-nums text-[#5C4A54]">
                    {tp.units} sold · <strong className="text-[#30262B]">{formatPKR(tp.revenue)}</strong>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-[#EBDCE1] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#30262B]">
              Recent Orders
            </h2>
            <button
              type="button"
              onClick={() => onSelectSection('orders')}
              className="text-xs font-medium text-[#76546A] hover:underline"
            >
              View All Orders
            </button>
          </div>
          {analytics.recentOrders.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#5C4A54]">
              Orders placed by shoppers will appear here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#F5E6EA] text-xs">
              {analytics.recentOrders.map((ord) => (
                <li key={ord.orderNumber} className="flex items-center justify-between py-2.5">
                  <div>
                    <p className="font-semibold text-[#30262B]">
                      {ord.orderNumber} · {ord.customer.fullName}
                    </p>
                    <p className="text-[#5C4A54]">
                      {ord.customer.city} · {formatOrderStatusLabel(ord.status)}
                    </p>
                  </div>
                  <span className="font-semibold tabular-nums text-[#30262B]">
                    {formatPKR(ord.total)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
