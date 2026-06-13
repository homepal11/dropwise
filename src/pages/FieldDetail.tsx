import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Droplets, Leaf, Ruler, CalendarDays, Play, Ban, CloudRain } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from "recharts";
import { useI18n } from "@/lib/i18n";
import { getFieldById } from "@/lib/fields";

const moistureData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  moisture: Math.max(15, Math.min(80, 50 + Math.sin(i * 0.5) * 20 + (Math.random() - 0.5) * 10)),
}));

const rainData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  actual: Math.random() > 0.7 ? Math.floor(Math.random() * 15) : 0,
  forecast: Math.random() > 0.6 ? Math.floor(Math.random() * 12) : 0,
}));

const FieldDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useI18n();
  const field = id ? getFieldById(id, t) : undefined;
  const logs = [
    { date: "03.04.2026", action: t("field.log.watering"), reason: t("field.log.watering.reason") },
    { date: "01.04.2026", action: t("field.log.cancelled"), reason: t("field.log.cancelled.reason") },
    { date: "29.03.2026", action: t("field.log.planned"), reason: t("field.log.planned.reason") },
    { date: "27.03.2026", action: t("field.log.cancelled"), reason: t("field.log.cancelled.reason2") },
  ];

  if (!field) return <DashboardLayout><p>{t("field.notfound")}</p></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/dashboard")} className="p-2 rounded-lg hover:bg-muted"><ArrowLeft className="h-5 w-5" /></button>
          <div>
            <h1 className="text-2xl font-bold">{field.name}</h1>
            <p className="text-sm text-muted-foreground">{field.crop} · {field.phase || t("field.phase.default")}</p>
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Ruler, label: t("field.area"), value: `${field.area} ha` },
            { icon: Leaf, label: t("field.crop"), value: field.crop },
            { icon: Droplets, label: t("field.moisture"), value: `${field.moisture}%` },
            { icon: CalendarDays, label: t("field.phase"), value: field.phase || t("field.phase.default") },
          ].map((c, i) => (
            <div key={i} className="dashboard-panel p-4 rounded-xl">
              <c.icon className="h-4 w-4 text-primary mb-2" />
              <div className="text-xs text-muted-foreground">{c.label}</div>
              <div className="font-bold">{c.value}</div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="dashboard-panel rounded-2xl p-5">
            <h3 className="font-semibold mb-4">{t("field.moisture30")}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={moistureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Line type="monotone" dataKey="moisture" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="dashboard-panel rounded-2xl p-5">
            <h3 className="font-semibold mb-4">{t("field.rain")}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={rainData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="actual" fill="hsl(var(--info))" radius={[2, 2, 0, 0]} name={t("field.actual")} />
                <Bar dataKey="forecast" fill="hsl(var(--info) / 0.3)" radius={[2, 2, 0, 0]} name={t("field.forecast")} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Next action & controls */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="dashboard-panel rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">{t("field.planner")}</h3>
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
              <p className="text-sm font-medium">{t("field.nextWatering")} <strong>18 mm</strong></p>
              <p className="text-xs text-muted-foreground mt-1">{t("field.thresholdNote")}</p>
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 gap-2"><Play className="h-4 w-4" /> {t("field.runnow")}</Button>
              <Button variant="outline" className="flex-1 gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"><Ban className="h-4 w-4" /> {t("field.cancel")}</Button>
            </div>
          </div>

          <div className="dashboard-panel rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">{t("field.log")}</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {logs.map((l, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <div className="text-xs text-muted-foreground w-20 shrink-0 pt-0.5">{l.date}</div>
                  <div>
                    <div className="font-medium flex items-center gap-1.5">
                      {l.action === t("field.log.cancelled") ? <CloudRain className="h-3 w-3 text-info" /> : <Droplets className="h-3 w-3 text-primary" />}
                      {l.action}
                    </div>
                    <div className="text-xs text-muted-foreground">{l.reason}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FieldDetail;
