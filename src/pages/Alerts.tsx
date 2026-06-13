import { Bell, AlertTriangle, Droplets, CheckCircle, Info, CloudRain } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { useI18n } from "@/lib/i18n";

const typeStyles = {
  critical: "border-destructive/30 bg-destructive/5",
  auto: "border-primary/30 bg-primary/5",
  cancel: "border-info/30 bg-info/5",
  info: "border-border bg-muted/30",
  success: "border-success/30 bg-success/5",
};

const iconColors = {
  critical: "text-destructive",
  auto: "text-primary",
  cancel: "text-info",
  info: "text-muted-foreground",
  success: "text-success",
};

const Alerts = () => {
  const { t } = useI18n();
  const alerts = [
    { type: "critical" as const, icon: AlertTriangle, title: t("alerts.critical.low"), desc: t("alerts.critical.low.desc"), time: t("time.5m") },
    { type: "auto" as const, icon: Droplets, title: t("alerts.auto.start"), desc: t("alerts.auto.start.desc"), time: t("time.2h") },
    { type: "cancel" as const, icon: CloudRain, title: t("alerts.cancel.title"), desc: t("alerts.cancel.desc"), time: t("time.6h") },
    { type: "info" as const, icon: Info, title: t("alerts.report.title"), desc: t("alerts.report.desc"), time: t("time.1d") },
    { type: "success" as const, icon: CheckCircle, title: t("alerts.done.title"), desc: t("alerts.done.desc"), time: t("time.1d") },
    { type: "critical" as const, icon: AlertTriangle, title: t("alerts.sensor.title"), desc: t("alerts.sensor.desc"), time: t("time.2d") },
  ];

  return <DashboardLayout>
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <Bell className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">{t("alerts.title")}</h1>
      </div>
      <div className="space-y-3">
        {alerts.map((a, i) => (
          <div key={i} className={`flex gap-4 p-4 rounded-xl border ${typeStyles[a.type]} animate-slide-up`} style={{ animationDelay: `${i * 0.05}s` }}>
            <a.icon className={`h-5 w-5 mt-0.5 shrink-0 ${iconColors[a.type]}`} />
            <div className="flex-1">
              <div className="font-semibold text-sm">{a.title}</div>
              <div className="text-sm text-muted-foreground">{a.desc}</div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  </DashboardLayout>
};

export default Alerts;
