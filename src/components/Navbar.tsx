import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Droplets, Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";
import { useI18n } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const links = [
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.solutions"), href: "#solutions" },
    { label: t("nav.metrics"), href: "#metrics" },
    { label: t("nav.faq"), href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/60 backdrop-blur-xl border-b border-border/30">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl">
          <Droplets className="h-7 w-7 text-primary" />
          <span className="text-gradient">Dropwise</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher compact />
          <button onClick={toggle} className="p-2 rounded-lg hover:bg-muted transition-colors">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          {user ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>{t("nav.cabinet")}</Button>
              <Button variant="outline" size="sm" onClick={logout}>{t("nav.logout")}</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/auth?mode=login")}>{t("nav.login")}</Button>
              <Button size="sm" onClick={() => navigate("/auth?mode=register")}>{t("nav.register")}</Button>
            </>
          )}
        </div>

        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card/80 backdrop-blur-xl border-t border-border/30 animate-slide-up">
          <div className="flex flex-col p-4 gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm py-2" onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <div className="flex gap-2 pt-2 items-center">
              <LanguageSwitcher compact />
              <button onClick={toggle} className="p-2 rounded-lg hover:bg-muted">
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              {user ? (
                <>
                  <Button variant="ghost" size="sm" className="flex-1" onClick={() => { navigate("/dashboard"); setOpen(false); }}>{t("nav.cabinet")}</Button>
                  <Button variant="outline" size="sm" onClick={() => { logout(); setOpen(false); }}>{t("nav.logout")}</Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" className="flex-1" onClick={() => { navigate("/auth?mode=login"); setOpen(false); }}>{t("nav.login")}</Button>
                  <Button size="sm" className="flex-1" onClick={() => { navigate("/auth?mode=register"); setOpen(false); }}>{t("nav.register")}</Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
