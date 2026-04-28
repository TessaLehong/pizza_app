"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from '../styles/Charts.module.css';

const weeklyData = [
  { day: 'Mon', sales: 450, orders: 5 },
  { day: 'Tue', sales: 620, orders: 7 },
  { day: 'Wed', sales: 520, orders: 6 },
  { day: 'Thu', sales: 780, orders: 9 },
  { day: 'Fri', sales: 1100, orders: 13 },
  { day: 'Sat', sales: 1450, orders: 17 },
  { day: 'Sun', sales: 980, orders: 11 },
];

const toppingData = [
  { name: 'Pepperoni', value: 38 },
  { name: 'Cheese', value: 28 },
  { name: 'Chicken', value: 18 },
  { name: 'Mushroom', value: 10 },
  { name: 'Other', value: 6 },
];

const sizeData = [
  { size: 'Small', orders: 14 },
  { size: 'Medium', orders: 32 },
  { size: 'Large', orders: 22 },
];

const PIE_COLORS = ['#e63946', '#1a0a00', '#f5a623', '#2d6a4f', '#adb5bd'];

const totalSales = weeklyData.reduce((sum, d) => sum + d.sales, 0);
const totalOrders = weeklyData.reduce((sum, d) => sum + d.orders, 0);
const avgOrder = Math.round(totalSales / totalOrders);
const bestDay = weeklyData.reduce((a, b) => (a.sales > b.sales ? a : b));

function CustomTooltipSales({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltip}>
        <p className={styles.tooltipLabel}>{label}</p>
        <p className={styles.tooltipValue}>R{payload[0].value}</p>
      </div>
    );
  }
  return null;
}

function CustomTooltipOrders({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltip}>
        <p className={styles.tooltipLabel}>{label}</p>
        <p className={styles.tooltipValue}>{payload[0].value} orders</p>
      </div>
    );
  }
  return null;
}

export default function Charts() {
  return (
    <div className={styles.wrapper}>

      {/* Summary cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <p className={styles.statLabel}>Total Sales This Week</p>
          <p className={styles.statValue}>R{totalSales.toLocaleString('en-ZA')}</p>
          <p className={styles.statSub}>Across {totalOrders} orders</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.statLabel}>Total Orders</p>
          <p className={styles.statValue}>{totalOrders}</p>
          <p className={styles.statSub}>Orders completed</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.statLabel}>Average Order Value</p>
          <p className={styles.statValue}>R{avgOrder}</p>
          <p className={styles.statSub}>Per order</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.statLabel}>Busiest Day</p>
          <p className={styles.statValue}>{bestDay.day}</p>
          <p className={styles.statSub}>R{bestDay.sales} in sales</p>
        </div>
      </div>

      {/* Row 1 — Bar + Line */}
      <div className={styles.chartRow}>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h2 className={styles.chartTitle}>Daily Sales Revenue</h2>
              <p className={styles.chartSub}>Total rand value of completed orders per day</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e8df" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 13, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} tickFormatter={(v) => `R${v}`} />
              <Tooltip content={<CustomTooltipSales />} cursor={{ fill: 'rgba(230,57,70,0.05)' }} />
              <Bar dataKey="sales" fill="#e63946" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h2 className={styles.chartTitle}>Orders Completed Per Day</h2>
              <p className={styles.chartSub}>Number of orders processed each day</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e8df" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 13, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltipOrders />} />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#1a0a00"
                strokeWidth={2.5}
                dot={{ r: 5, fill: '#1a0a00', strokeWidth: 0 }}
                activeDot={{ r: 7, fill: '#e63946' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Row 2 — Pie + Bar */}
      <div className={styles.chartRow}>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h2 className={styles.chartTitle}>Most Popular Toppings</h2>
              <p className={styles.chartSub}>Breakdown of topping choices this week</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={toppingData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
              >
                {toppingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
              <Legend
                iconType="circle"
                iconSize={10}
                formatter={(value) => <span style={{ fontSize: 13, color: '#555' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h2 className={styles.chartTitle}>Orders by Pizza Size</h2>
              <p className={styles.chartSub}>Which sizes customers order most</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={sizeData}
              layout="vertical"
              margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e8df" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="size" tick={{ fontSize: 13, fill: '#888' }} axisLine={false} tickLine={false} width={55} />
              <Tooltip formatter={(value) => `${value} orders`} cursor={{ fill: 'rgba(230,57,70,0.05)' }} />
              <Bar dataKey="orders" fill="#1a0a00" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}