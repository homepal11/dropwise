import { useNavigate } from "react-router-dom";
import { Droplets, Satellite, Radio, CloudRain, TrendingUp, Timer, ChevronDown, Shield, Zap, BarChart3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import heroBg from "@/assets/hero-bg.jpg";
import satelliteImg from "@/assets/satellite-field.jpg";
import sensorImg from "@/assets/sensor-field.jpg";
import meteoImg from "@/assets/meteo-station.jpg";
import { useState } from "react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Поля" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center py-32">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Droplets className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Умное орошение</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Контроль{" "}
            <span className="text-gradient">каждой капли</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            ИИ-система управления поливом, которая экономит воду, увеличивает урожайность и окупается за один сезон
          </p>
          <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <Button size="lg" className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105" onClick={() => navigate("/auth?mode=register")}>
              Подключить поле
            </Button>
          </div>
          <a href="#solutions" className="inline-block mt-12 animate-pulse-gentle">
            <ChevronDown className="h-8 w-8 text-muted-foreground" />
          </a>
        </div>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Три режима работы</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">Выберите подходящий уровень точности для вашего хозяйства</p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { img: satelliteImg, icon: Satellite, title: "Без датчиков", desc: "Спутниковые данные и ИИ-модель. Точность до 80%", tag: "Базовый" },
              { img: sensorImg, icon: Radio, title: "С датчиком", desc: "Данные в реальном времени с датчиков влажности почвы", tag: "Оптимальный" },
              { img: meteoImg, icon: CloudRain, title: "С метеостанцией", desc: "Максимальная точность для крупных хозяйств", tag: "Профессиональный" },
            ].map((s, i) => (
              <div key={i} className="group rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-slide-up" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="relative h-48 overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" width={512} height={512} />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">{s.tag}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10"><s.icon className="h-5 w-5 text-primary" /></div>
                    <h3 className="text-lg font-bold">{s.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section id="metrics" className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { value: "-35%", label: "Экономия воды", icon: Droplets, color: "text-info" },
              { value: "+20%", label: "Рост урожайности", icon: TrendingUp, color: "text-success" },
              { value: "1 сезон", label: "Окупаемость", icon: Timer, color: "text-accent" },
            ].map((m, i) => (
              <div key={i} className="text-center p-8 rounded-2xl bg-card border border-border hover:shadow-lg transition-all animate-scale-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <m.icon className={`h-10 w-10 mx-auto mb-4 ${m.color}`} />
                <div className="text-4xl md:text-5xl font-extrabold mb-2">{m.value}</div>
                <div className="text-muted-foreground font-medium">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Почему Dropwise?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Shield, title: "Надежность", desc: "Система работает 24/7, автоматически адаптируясь к погодным условиям" },
              { icon: Zap, title: "Автоматизация", desc: "ИИ принимает решения о поливе, учитывая прогноз погоды и состояние почвы" },
              { icon: BarChart3, title: "Аналитика", desc: "Детальные отчеты по экономии воды и росту урожайности" },
              { icon: Users, title: "Поддержка", desc: "Чат с агрономом и база знаний на русском и казахском языках" },
            ].map((f, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-xl bg-card border border-border animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="p-3 rounded-lg bg-primary/10 h-fit"><f.icon className="h-6 w-6 text-primary" /></div>
                <div>
                  <h3 className="font-bold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Вопросы и ответы</h2>
          <FAQList />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Droplets className="h-5 w-5 text-primary" />
            <span className="font-bold text-foreground">Dropwise</span>
          </div>
          © 2025 Dropwise. Все права защищены.
        </div>
      </footer>
    </div>
  );
};

const FAQList = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const items = [
    { q: "Как быстро начать работу?", a: "Регистрация занимает 5 минут. Вы указываете координаты поля, выбираете культуру — и система начинает работу на спутниковых данных даже без датчиков." },
    { q: "Нужен ли интернет на поле?", a: "Для базового режима — нет, спутниковые данные обрабатываются в облаке. Для датчиков нужен мобильный интернет или LoRa-сеть." },
    { q: "Какие культуры поддерживаются?", a: "Пшеница, кукуруза, хлопок, картофель, овощи и многие другие. Система адаптирует алгоритмы под каждую культуру." },
    { q: "Как получить госсубсидию?", a: "В разделе аналитики вы можете скачать PDF-отчет, который принимается для получения до 80% госсубсидий." },
  ];
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="rounded-xl border border-border bg-card overflow-hidden">
          <button className="w-full flex items-center justify-between p-5 text-left font-medium hover:bg-muted/50 transition-colors" onClick={() => setOpenIdx(openIdx === i ? null : i)}>
            {item.q}
            <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${openIdx === i ? "rotate-180" : ""}`} />
          </button>
          {openIdx === i && (
            <div className="px-5 pb-5 text-sm text-muted-foreground animate-fade-in">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Landing;
