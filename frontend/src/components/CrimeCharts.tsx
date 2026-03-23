import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LineChart,
  Line,
} from "recharts";
import { CrimeStats } from "@/services/statsService";

interface CrimeChartsProps {
  stats: CrimeStats;
}

const CHART_COLORS = [
  "hsl(217, 91%, 60%)",
  "hsl(347, 77%, 50%)",
  "hsl(24, 95%, 53%)",
  "hsl(168, 76%, 36%)",
  "hsl(262, 83%, 58%)",
  "hsl(199, 89%, 48%)",
  "hsl(43, 96%, 56%)",
  "hsl(142, 71%, 45%)",
  "hsl(291, 64%, 42%)",
  "hsl(350, 89%, 60%)",
];

const chartTooltipStyle = {
  backgroundColor: "hsl(0, 0%, 100%)",
  border: "1px solid hsl(214, 32%, 91%)",
  borderRadius: "6px",
  fontSize: "11px",
  fontFamily: "'Public Sans', sans-serif",
};

const CrimeCharts = ({ stats }: CrimeChartsProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Crime Distribution Bar Chart */}
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Crime Type Distribution
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={stats.crimeDistribution} layout="vertical" margin={{ left: 10, right: 16, top: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)", fontFamily: "'JetBrains Mono'" }} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)" }}
              width={110}
            />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Bar dataKey="value" radius={[0, 3, 3, 0]} barSize={16}>
              {stats.crimeDistribution.map((_, index) => (
                <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Hourly Distribution */}
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Hourly Crime Distribution
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={stats.hourlyCrime} margin={{ left: -10, right: 16, top: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="hourGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
            <XAxis
              dataKey="hour"
              tick={{ fontSize: 9, fill: "hsl(215, 16%, 47%)", fontFamily: "'JetBrains Mono'" }}
              interval={2}
            />
            <YAxis tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)", fontFamily: "'JetBrains Mono'" }} />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Area
              type="monotone"
              dataKey="count"
              stroke="hsl(217, 91%, 60%)"
              strokeWidth={2}
              fill="url(#hourGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Trend */}
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Monthly Crime Trend
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={stats.monthlyCrime} margin={{ left: -10, right: 16, top: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)" }} />
            <YAxis tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)", fontFamily: "'JetBrains Mono'" }} />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Bar dataKey="count" fill="hsl(217, 91%, 60%)" radius={[3, 3, 0, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Yearly Trend */}
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Yearly Crime Trend
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={stats.yearlyTrend} margin={{ left: -10, right: 16, top: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" />
            <XAxis dataKey="year" tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)" }} />
            <YAxis tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)", fontFamily: "'JetBrains Mono'" }} />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Line
              type="monotone"
              dataKey="count"
              stroke="hsl(347, 77%, 50%)"
              strokeWidth={2.5}
              dot={{ fill: "hsl(347, 77%, 50%)", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Locations */}
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Top Crime Locations
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={stats.topLocations} layout="vertical" margin={{ left: 10, right: 16, top: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 32%, 91%)" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)", fontFamily: "'JetBrains Mono'" }} />
            <YAxis
              type="category"
              dataKey="location"
              tick={{ fontSize: 10, fill: "hsl(215, 16%, 47%)" }}
              width={95}
            />
            <Tooltip contentStyle={chartTooltipStyle} />
            <Bar dataKey="count" fill="hsl(168, 76%, 36%)" radius={[0, 3, 3, 0]} barSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Crime Type Pie Chart */}
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Crime Category Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={stats.crimeDistribution.slice(0, 8)}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={95}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              stroke="none"
            >
              {stats.crimeDistribution.slice(0, 8).map((_, index) => (
                <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={chartTooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center mt-1">
          {stats.crimeDistribution.slice(0, 8).map((item, i) => (
            <div key={item.name} className="flex items-center gap-1.5">
              <div
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
              />
              <span className="text-[10px] text-muted-foreground">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrimeCharts;
