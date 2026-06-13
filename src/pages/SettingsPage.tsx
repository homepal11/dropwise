import { useState } from "react";
import { Settings, MapPin, Leaf, Droplets, Radio, Cpu } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";

const SettingsPage = () => {
  const [autoMode, setAutoMode] = useState(true);
  const { t } = useI18n();

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">{t("settings.title")}</h1>
        </div>

        {/* Fields settings */}
        <div className="dashboard-panel rounded-2xl p-6 space-y-6">
          <h3 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {t("settings.fields")}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("settings.coords")}</label>
              <Input placeholder="51.1234, 71.5678" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("settings.crop")}</label>
              <Input placeholder={t("crop.wheat")} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("settings.area")}</label>
              <Input type="number" placeholder="45" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("settings.threshold")}</label>
              <Input type="number" placeholder="30" />
            </div>
          </div>
          <Button>{t("settings.save")}</Button>
        </div>

        {/* Mode */}
        <div className="dashboard-panel rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2"><Cpu className="h-4 w-4 text-primary" /> {t("settings.mode")}</h3>
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div>
              <div className="font-medium">{t("settings.auto")}</div>
              <div className="text-sm text-muted-foreground">{t("settings.auto.desc")}</div>
            </div>
            <Switch checked={autoMode} onCheckedChange={setAutoMode} />
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div>
              <div className="font-medium">{t("settings.recommend")}</div>
              <div className="text-sm text-muted-foreground">{t("settings.recommend.desc")}</div>
            </div>
            <Switch checked={!autoMode} onCheckedChange={() => setAutoMode(false)} />
          </div>
        </div>

        {/* Sensors */}
        <div className="dashboard-panel rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2"><Radio className="h-4 w-4 text-primary" /> {t("settings.sensors")}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("settings.sensorid")}</label>
              <Input placeholder="SENSOR-001" />
            </div>
            <div className="flex items-end">
              <Button className="w-full">{t("settings.connect")}</Button>
            </div>
          </div>
          <div className="space-y-2">
            {["SENSOR-001", "SENSOR-002"].map((s) => (
              <div key={s} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 text-sm">
                <span className="font-medium">{s}</span>
                <span className="flex items-center gap-2 text-success"><span className="h-2 w-2 rounded-full bg-success" /> Онлайн</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
