import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Droplets, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/AuthContext";
import { toast } from "sonner";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const { login, register, user } = useAuth();
  const navigate = useNavigate();

  // Редирект, если уже залогинен
  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    
    setLoading(true);
    try {
      if (isLogin) {
        await login(email, password);
        toast.success("С возвращением!");
      } else {
        await register(name, email, password);
        toast.success("Аккаунт создан!");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Ошибка доступа");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative p-4">
      <div className="w-full max-w-md bg-white border rounded-3xl p-8 shadow-xl">
        <div className="text-center mb-8">
          <Droplets className="h-12 w-12 text-blue-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900">
            {isLogin ? "Вход в Dropwise" : "Регистрация"}
          </h1>
          <p className="text-slate-500 text-sm mt-2">
            {isLogin ? "Введите данные для входа" : "Заполните форму для создания аккаунта"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="text-xs font-bold uppercase text-slate-400 ml-1">Имя</label>
              <Input 
                placeholder="Алан" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                required 
                className="rounded-xl"
              />
            </div>
          )}
          
          <div>
            <label className="text-xs font-bold uppercase text-slate-400 ml-1">Email</label>
            <Input 
              type="email" 
              placeholder="mail@example.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className="rounded-xl"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-slate-400 ml-1">Пароль</label>
            <div className="relative">
              <Input 
                type={showPw ? "text" : "password"} 
                placeholder="••••••••" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="rounded-xl"
              />
              <button 
                type="button" 
                onClick={() => setShowPw(!showPw)} 
                className="absolute right-3 top-3 text-slate-400 hover:text-blue-500"
              >
                {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full h-12 rounded-xl text-base font-bold transition-all active:scale-95" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : (
              <>{isLogin ? "Войти" : "Создать аккаунт"} <ArrowRight className="ml-2 h-5 w-5" /></>
            )}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;