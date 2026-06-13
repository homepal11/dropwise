import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  Droplets, LayoutDashboard, BarChart3, Bell, Settings, 
  HelpCircle, LogOut, Sun, Moon, Menu, X, ChevronRight, 
  User, MessageSquare // Добавили иконку MessageSquare
} from "lucide-react";
import { useTheme } from "@/lib/ThemeContext";
import { useAuth } from "@/lib/AuthContext";
import { useI18n } from "@/lib/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import dashboardBg from "@/assets/dashboard-bg.jpg";
import type { ReactNode } from "react";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  // Добавлен новый пункт "Чат фермеров" в массив навигации
  const navItems = [
    { icon: LayoutDashboard, label: t("sidebar.fields"), path: "/dashboard" },
    { icon: MessageSquare, label: "Чат фермеров", path: "/chat" }, // НОВАЯ ВКЛАДКА
    { icon: BarChart3, label: t("sidebar.analytics"), path: "/dashboard/analytics" },
    { icon: Bell, label: t("sidebar.alerts"), path: "/dashboard/alerts" },
    { icon: User, label: t("sidebar.profile"), path: "/dashboard/profile" },
    { icon: Settings, label: t("sidebar.settings"), path: "/dashboard/settings" },
    { icon: HelpCircle, label: t("sidebar.support"), path: "/dashboard/support" },
  ];

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <div className="min-h-screen flex bg-background relative overflow-hidden font-sans">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img src={dashboardBg} alt="" className="w-full h-full scale-110 object-cover opacity-30 saturate-[0.8] dark:opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-background/50 via-background/68 to-background/82 dark:from-background/45 dark:via-background/62 dark:to-background/80" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at top right, hsl(var(--primary) / 0.18), transparent 30%), radial-gradient(circle at bottom left, hsl(var(--accent) / 0.12), transparent 28%)",
          }}
        />
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`dashboard-panel-strong fixed inset-y-0 left-0 z-50 w-64 flex flex-col border-r transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center gap-2 px-6 h-16 border-b border-border/50">
          <Droplets className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg text-gradient">Dropwise</span>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${active ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"}`}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-border/50 space-y-2">
          <LanguageSwitcher />
          <button onClick={toggle} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted/50 w-full transition-colors">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {theme === "dark" ? t("sidebar.light") : t("sidebar.dark")}
          </button>
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 w-full transition-colors">
            <LogOut className="h-4 w-4" /> {t("nav.logout")}
          </button>
        </div>
      </aside>

      {/* Content Area */}
      <div className="dashboard-shell flex-1 lg:ml-64 relative z-10">
        <header className="dashboard-panel-strong sticky top-0 z-30 h-16 border-x-0 border-t-0 flex items-center justify-between px-4 lg:px-8">
          <button className="lg:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground uppercase font-black tracking-widest text-[10px]">
            <Link to="/dashboard" className="hover:text-foreground transition-colors">{t("sidebar.home")}</Link>
            {location.pathname !== "/dashboard" && (
              <>
                <ChevronRight className="h-3 w-3" />
                <span className="text-foreground">{navItems.find(n => n.path === location.pathname)?.label || "Чат"}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/dashboard/alerts" className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive animate-pulse" />
            </Link>
            <Link to="/dashboard/profile" className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground text-sm font-bold hover:shadow-lg transition-shadow">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </Link>
          </div>
        </header>

        <main className="p-4 lg:p-8 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;