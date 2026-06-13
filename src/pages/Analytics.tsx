import { BarChart3, Download, Droplets, Zap, CloudOff } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from "recharts";
import { useI18n } from "@/lib/i18n";

const COLORS = ["hsl(142 60% 40%)", "hsl(210 80% 55%)", "hsl(38 92% 50%)"];

const Analytics = () => {
  const { t } = useI18n();
  const monthlyData = [
    { month: t("month.jan"), water: 0 }, { month: t("month.feb"), water: 0 }, { month: t("month.mar"), water: 120 },
    { month: t("month.apr"), water: 280 }, { month: t("month.may"), water: 350 }, { month: t("month.jun"), water: 234 },
  ];
  const aiStats = [
    { name: t("analytics.auto"), value: 68 },
    { name: t("analytics.weathercancel"), value: 22 },
    { name: t("analytics.manual"), value: 10 },
  ];

  return <DashboardLayout>
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <BarChart3 className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">{t("analytics.title")}</h1>
        </div>
        <Button variant="outline" className="gap-2"><Download className="h-4 w-4" /> {t("analytics.download")}</Button>
      </div>

      {/* Economy cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="dashboard-panel p-6 rounded-2xl text-center">
          <Droplets className="h-8 w-8 mx-auto mb-3 text-info" />
          <div className="text-3xl font-extrabold">576 m³</div>
          <div className="text-sm text-muted-foreground">{t("analytics.watersaved")}</div>
        </div>
        <div className="dashboard-panel p-6 rounded-2xl text-center">
          <Zap className="h-8 w-8 mx-auto mb-3 text-warning" />
          <div className="text-3xl font-extrabold">₸ 345 000</div>
          <div className="text-sm text-muted-foreground">{t("analytics.moneysaved")}</div>
        </div>
        <div className="dashboard-panel p-6 rounded-2xl text-center">
          <CloudOff className="h-8 w-8 mx-auto mb-3 text-primary" />
          <div className="text-3xl font-extrabold">22</div>
          <div className="text-sm text-muted-foreground">{t("analytics.cancelled")}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="dashboard-panel rounded-2xl p-5">
          <h3 className="font-semibold mb-4">{t("analytics.monthly")}</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 12 }} />
              <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="water" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Water usage (m³)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-panel rounded-2xl p-5">
          <h3 className="font-semibold mb-4">{t("analytics.ai")}</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={aiStats} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                {aiStats.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {aiStats.map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <span className="h-2 w-2 rounded-full" style={{ background: COLORS[i] }} />
                {s.name} ({s.value}%)
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subsidies */}
      <div className="dashboard-panel rounded-2xl p-6">
        <h3 className="font-semibold mb-2">{t("analytics.subsidies")}</h3>
        <p className="text-sm text-muted-foreground mb-4">{t("analytics.subsidies.desc")}</p>
        <Button className="gap-2"><Download className="h-4 w-4" /> {t("analytics.subsidies.btn")}</Button>
      </div>
    </div>
  </DashboardLayout>
};

export default Analytics;
