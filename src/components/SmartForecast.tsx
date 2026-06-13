import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Droplets, Send, Sprout, Info, 
  ArrowUpCircle, Waves 
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface SmartForecastProps {
  selectedArea?: any;
}

const SmartForecast = ({ selectedArea }: SmartForecastProps) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [plant, setPlant] = useState("кукуруза"); // Дефолт как на скрине

  const getPrediction = async () => {
    if (!selectedArea) {
      alert("Сначала выделите область на карте!");
      return;
    }

    setLoading(true);
    setResult(null); // Сбрасываем старый результат

    try {
      const lat = selectedArea[0].lat;
      const lon = selectedArea[0].lng;

      const response = await fetch("http://localhost:5000/api/ai/forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lat, lon, plant }),
      });

      const data = await response.json();
      console.log("DEBUG: received data", data); // Лог в консоль браузера
      setResult(data);
    } catch (error) {
      console.error("Ошибка запроса:", error);
    } finally {
      setLoading(false);
    }
  };

  // Вычисляем процент влажности для отображения (берем PCT если есть, иначе moisture * 100)
  const displayMoisturePct = result 
    ? (result.current_moisture_pct || Math.round((result.moisture || 0) * 100)) 
    : 0;

  return (
    <div className="bg-white rounded-[2rem] p-6 border shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Sprout className="h-4 w-4 text-green-500" /> AI Анализ почвы
        </h3>
        {result && (
          <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase ${
            result.status === 'critical' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
          }`}>
            {result.status === 'critical' ? 'Требует внимания' : 'В норме'}
          </span>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Культура для анализа</label>
        <select 
          className="w-full p-3 rounded-2xl border bg-slate-50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-green-500/20"
          value={plant}
          onChange={(e) => setPlant(e.target.value)}
        >
          <option value="пшеница">Пшеница</option>
          <option value="картофель">Картофель</option>
          <option value="кукуруза">Кукуруза</option>
          <option value="подсолнечник">Подсолнечник</option>
        </select>
      </div>

      <Button 
        onClick={getPrediction} 
        disabled={loading} 
        className="w-full py-7 rounded-2xl gap-3 bg-green-500 hover:bg-green-600 transition-all group shadow-sm hover:shadow-lg"
      >
        <Send className="h-4 w-4" /> 
        <span className="font-bold uppercase text-xs tracking-wider">
          {loading ? "Идет расчет..." : "Запустить прогноз"}
        </span>
      </Button>

      {/* Вывод результатов (Исправлено, чтобы не было NaN) */}
      <div className={`space-y-4 ${result ? '' : 'opacity-30'}`}>
        
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase">Текущая влажность</p>
              {/* НАДЕЖНЫЙ ВЫВОД */}
              <p className="text-3xl font-black text-slate-900">{displayMoisturePct || 0}%</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase">Оптимально</p>
              <p className="text-sm font-bold text-green-600">{result?.optimal_growth_range || '0-0%'}</p>
            </div>
          </div>
          <Progress value={displayMoisturePct || 0} className="h-2 bg-slate-200" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
            <Waves className="h-4 w-4 text-blue-500 mb-2" />
            <p className="text-[9px] font-black text-blue-600/60 uppercase leading-none">Нужно добавить</p>
            {/* Берем 0.0 если liters_needed нет */}
            <p className="text-lg font-black text-blue-700">{result?.liters_needed || '0.0'} л</p>
          </div>
          <div className="p-4 rounded-2xl bg-green-50 border border-green-100">
            <ArrowUpCircle className="h-4 w-4 text-green-500 mb-2" />
            <p className="text-[9px] font-black text-green-600/60 uppercase leading-none">Целевой уровень</p>
            {/* Берем 0 если target_pct нет */}
            <p className="text-lg font-black text-green-700">{result?.target_pct || '0'}%</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border shadow-sm flex gap-3 items-start min-h-[50px]">
          <Info className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
          <p className="text-[11px] font-medium leading-relaxed text-slate-600">
            {result?.decision || 'Выделите область и нажмите запуск'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SmartForecast;