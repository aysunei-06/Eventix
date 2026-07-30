import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 6200 },
  { month: "Mar", revenue: 5200 },
  { month: "Apr", revenue: 8100 },
  { month: "May", revenue: 7600 },
  { month: "Jun", revenue: 9800 },
  { month: "Jul", revenue: 11200 },
];

export default function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
          </linearGradient>
        </defs>

        <XAxis
          dataKey="month"
          stroke="#64748B"
          tickLine={false}
          axisLine={false}
        />

        <Tooltip />

        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#8B5CF6"
          strokeWidth={4}
          fill="url(#revenue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}