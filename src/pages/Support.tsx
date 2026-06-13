import { useState, useEffect, useRef } from "react";
import { Send, Loader2, Leaf, MessageSquare, Bot, User } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const Support = () => {
  const [messages, setMessages] = useState([
    { from: "agent", text: "Здравствуйте! Я ваш персональный ИИ-агроном. Чем могу помочь с вашим хозяйством?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Автопрокрутка к последнему сообщению
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isTyping]);

  const askAI = async (text: string) => {
  setIsTyping(true);
  try {
    // Добавляем apikey прямо в URL как параметр — это обходит многие блокировки
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    const url = `https://njfneniaqccqfucofhje.supabase.co/functions/v1/chat-agro?apikey=${anonKey}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${anonKey}` // Дублируем для надежности
      },
      body: JSON.stringify({ question: text })
    });

    if (response.status === 401) {
      throw new Error("Всё еще 401: проверьте настройки JWT в Dashboard");
    }

    const data = await response.json();
    setMessages(prev => [...prev, { from: "agent", text: data.answer || "Ошибка формата ответа" }]);

  } catch (err: any) {
    console.error("Chat Error:", err);
    setMessages(prev => [...prev, { 
      from: "agent", 
      text: "Ошибка 401. Пожалуйста, зайдите в Supabase Dashboard -> Functions -> chat-agro -> Settings и ВЫКЛЮЧИТЕ 'Enforce JWT Verification'." 
    }]);
  } finally {
    setIsTyping(false);
  }
};

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    const userText = input.trim();
    setMessages(prev => [...prev, { from: "user", text: userText }]);
    setInput("");
    askAI(userText);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 h-[calc(100vh-120px)] flex flex-col pb-6">
        
        {/* Заголовок */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 bg-primary/10 rounded-2xl">
            <Leaf className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Dropwise AI</h1>
            <p className="text-sm text-slate-500 font-medium">Агрономическая экспертиза 24/7</p>
          </div>
        </div>

        {/* Контейнер чата */}
        <div className="flex-1 bg-white border border-slate-200 rounded-[2.5rem] shadow-xl shadow-slate-200/50 flex flex-col overflow-hidden relative">
          
          {/* Фон (декоративный градиент) */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white pointer-events-none" />

          {/* Область сообщений */}
          <div 
            ref={scrollRef} 
            className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 custom-scrollbar"
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex items-end gap-3 ${m.from === "user" ? "flex-row-reverse" : "flex-row"}`}>
                {/* Иконки аватаров */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.from === "user" ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  {m.from === "user" ? <User size={16} /> : <Bot size={16} />}
                </div>

                {/* Бабл сообщения */}
                <div className={`max-w-[75%] px-5 py-3.5 text-sm leading-relaxed shadow-sm ${
                  m.from === "user" 
                    ? "bg-primary text-white rounded-2xl rounded-br-none" 
                    : "bg-white border border-slate-100 text-slate-700 rounded-2xl rounded-bl-none"
                }`}>
                  {m.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                  <Bot size={16} />
                </div>
                <div className="bg-white border border-slate-100 px-5 py-3 rounded-2xl rounded-bl-none flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-xs text-slate-400 font-medium italic">Агроном анализирует данные...</span>
                </div>
              </div>
            )}
          </div>

          {/* Инпут */}
          <div className="p-5 bg-white/80 backdrop-blur-md border-t border-slate-100 z-10">
            <div className="max-w-3xl mx-auto flex gap-3 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 focus-within:ring-4 focus-within:ring-primary/10 focus-within:border-primary/30 transition-all duration-300">
              <Input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Спросите о почве, вредителях или поливе..."
                className="border-none bg-transparent shadow-none focus-visible:ring-0 text-slate-700 placeholder:text-slate-400"
                disabled={isTyping}
              />
              <Button 
                onClick={handleSend} 
                disabled={isTyping || !input.trim()}
                className="rounded-xl px-6 h-11 bg-primary hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all active:scale-95"
              >
                {isTyping ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send size={18} />}
              </Button>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-3 uppercase tracking-widest font-semibold">
              Dropwise AI Advisor v1.0
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Support;