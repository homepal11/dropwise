import { useState } from "react";
import { User, Mail, Phone, Building, MapPin, Save, Camera } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/AuthContext";
import { useI18n } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Profile = () => {
  const { user } = useAuth();
  const { t } = useI18n();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("+7 700 123 4567");
  const [farm, setFarm] = useState(t("profile.farm.default"));
  const [region, setRegion] = useState(t("profile.region.default"));

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center gap-3">
          <User className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">{t("profile.title")}</h1>
        </div>

        {/* Avatar */}
        <div className="dashboard-panel rounded-2xl p-6 flex items-center gap-6">
          <div className="relative group">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground text-3xl font-bold">
              {name.charAt(0).toUpperCase()}
            </div>
            <button className="absolute inset-0 rounded-full bg-foreground/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Camera className="h-5 w-5 text-primary-foreground" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold">{name}</h2>
            <p className="text-sm text-muted-foreground">{email}</p>
            <p className="text-xs text-muted-foreground mt-1">{farm}</p>
          </div>
        </div>

        {/* Personal Info */}
        <div className="dashboard-panel rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2"><User className="h-4 w-4 text-primary" /> {t("profile.title")}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("profile.name")}</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("profile.email")}</label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("profile.phone")}</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("profile.farm")}</label>
              <Input value={farm} onChange={(e) => setFarm(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t("profile.region")}</label>
              <Input value={region} onChange={(e) => setRegion(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Language */}
        <div className="dashboard-panel rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2">{t("profile.lang")}</h3>
          <LanguageSwitcher />
        </div>

        <Button className="gap-2"><Save className="h-4 w-4" /> {t("profile.save")}</Button>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
