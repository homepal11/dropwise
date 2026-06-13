import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/ThemeContext";
import { AuthProvider } from "@/lib/AuthContext";
import { I18nProvider } from "@/lib/i18n";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import FieldDetail from "./pages/FieldDetail";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/SettingsPage";
import Support from "./pages/Support";
import Profile from "./pages/Profile";
import AddField from "./pages/AddField";
import NotFound from "./pages/NotFound";
import Chat from "./pages/Chat";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <I18nProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dashboard/field/:id" element={<FieldDetail />} />
                <Route path="/dashboard/alerts" element={<Alerts />} />
                <Route path="/dashboard/analytics" element={<Analytics />} />
                <Route path="/dashboard/settings" element={<SettingsPage />} />
                <Route path="/dashboard/support" element={<Support />} />
                <Route path="/dashboard/profile" element={<Profile />} />
                <Route path="/dashboard/add-field" element={<AddField />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </I18nProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
