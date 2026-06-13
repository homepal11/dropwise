import { useEffect, useRef, useState } from "react";
import {
  Droplets, Cloud, Thermometer, Plus, CalendarDays,
  TrendingDown, Zap, Activity, Sun, ChevronRight, Map as MapIcon,
  Play, Square, Save, X
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import SmartForecast from "@/components/SmartForecast";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useI18n } from "@/lib/i18n";
import { getAllFields, type FieldRecord, type FieldStatus, type FieldPoint } from "@/lib/fields";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";

interface ExtendedField extends FieldRecord {
  geometry?: GeoJSON.Polygon;
}

const OverviewMap = ({ fields, drawingEnabled, onPolygonCreated }: {
  fields: ExtendedField[];
  drawingEnabled: boolean;
  onPolygonCreated: (polygonCoords: number[][][]) => void;
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const drawnLayersRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const map = L.map(mapRef.current, { zoomControl: true }).setView([54.85, 69.25], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    mapInstanceRef.current = map;
    const drawnLayers = L.layerGroup().addTo(map);
    drawnLayersRef.current = drawnLayers;
    return () => { map.remove(); };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !drawnLayersRef.current) return;
    drawnLayersRef.current.clearLayers();
    fields.forEach(field => {
      if (field.geometry && field.geometry.type === "Polygon") {
        const coords = field.geometry.coordinates[0].map(coord => [coord[1], coord[0]]);
        const polygon = L.polygon(coords as L.LatLngExpression[], {
          color: "#22c55e", weight: 3, fillColor: "#22c55e", fillOpacity: 0.2
        }).bindPopup(`<b>${field.name}</b><br/>Влажность: ${Math.round(field.moisture * 100)}%`);
        drawnLayersRef.current.addLayer(polygon);
      }
    });
  }, [fields]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (drawingEnabled) {
      map.pm.addControls({ position: 'topleft', drawPolygon: true, drawRectangle: true, removalMode: true });
      map.pm.setGlobalOptions({ allowSelfIntersection: false });
      const handleCreate = (e: any) => {
        const layer = e.layer;
        const latlngs = layer.getLatLngs()[0] as L.LatLng[];
        const coords = latlngs.map(latlng => [latlng.lng, latlng.lat]);
        coords.push(coords[0]);
        onPolygonCreated([coords]);
        map.pm.disableDraw();
        map.pm.removeControls();
      };
      map.on('pm:create', handleCreate);
      return () => {
        map.off('pm:create', handleCreate);
        map.pm.disableDraw();
        map.pm.removeControls();
      };
    } else {
      map.pm.disableDraw();
      map.pm.removeControls();
    }
  }, [drawingEnabled, onPolygonCreated]);

  return <div ref={mapRef} className="w-full h-full min-h-[300px]" />;
};

const DrawingMap = ({ onAreaSelected }: { onAreaSelected: (coords: any) => void }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mapRef.current) return;
    const map = L.map(mapRef.current).setView([54.85, 69.25], 14);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}').addTo(map);
    map.pm.addControls({ position: 'topleft', drawPolygon: true, drawRectangle: true, removalMode: true });
    map.on('pm:create', (e: any) => {
      const coords = e.layer.getLatLngs();
      onAreaSelected(Array.isArray(coords[0]) ? coords[0] : coords);
    });
    return () => { map.remove(); };
  }, [onAreaSelected]);
  return <div ref={mapRef} className="w-full h-full min-h-[350px] rounded-2xl" />;
};

const Dashboard = () => {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [fields, setFields] = useState<ExtendedField[]>([]);
  const [selectedArea, setSelectedArea] = useState<any>(null);
  const [drawingEnabled, setDrawingEnabled] = useState(false);
  const [irrigatingFieldId, setIrrigatingFieldId] = useState<string | null>(null);

  useEffect(() => {
    const loadFields = async () => {
      const data = await getAllFields(t);
      const savedGeoms = localStorage.getItem("fieldGeometries");
      const geometries = savedGeoms ? JSON.parse(savedGeoms) : {};
      const enriched = data.map(f => ({ ...f, geometry: geometries[f.id] || null }));
      setFields(enriched);
    };
    loadFields();
  }, [t]);

  const saveGeometry = (fieldsWithGeom: ExtendedField[]) => {
    const geoms: Record<string, GeoJSON.Polygon> = {};
    fieldsWithGeom.forEach(f => { if (f.geometry) geoms[f.id] = f.geometry; });
    localStorage.setItem("fieldGeometries", JSON.stringify(geoms));
  };

  const handlePolygonCreated = async (coords: number[][][]) => {
    const fieldName = prompt("Введите название нового поля:", "Поле " + (fields.length + 1));
    if (!fieldName) {
      setDrawingEnabled(false);
      return;
    }

    const defaultStatus: FieldStatus = fields.length > 0 
      ? fields[0].status 
      : ('active' as FieldStatus); // Replace 'active' with a valid status from your FieldStatus type

    const defaultCoords: FieldPoint = [69.25, 54.85];

    const newField: ExtendedField = {
      id: `field_${Date.now()}`,
      name: fieldName,
      moisture: 0.5,
      status: defaultStatus,
      area: 0,
      crop: "Not specified",
      coords: defaultCoords,
      geometry: { type: "Polygon", coordinates: coords }
    };

    const updatedFields = [...fields, newField];
    setFields(updatedFields);
    saveGeometry(updatedFields);
    setDrawingEnabled(false);
    alert(`Поле "${fieldName}" успешно добавлено!`);
  };

  const startIrrigation = (fieldId: string, fieldName: string) => {
    setIrrigatingFieldId(fieldId);
    alert(`💧 Полив поля "${fieldName}" начат.`);
  };

  const stopIrrigation = (fieldId: string, fieldName: string) => {
    if (irrigatingFieldId === fieldId) setIrrigatingFieldId(null);
    alert(`⏹️ Полив поля "${fieldName}" остановлен.`);
  };

  return (
    <DashboardLayout>
      <div className="p-4 space-y-6 bg-[#f8f9fa] min-h-screen">
        <div className="flex justify-between items-center px-2">
          <div className="flex gap-2 bg-white p-1 rounded-xl border shadow-sm">
            <button className="px-4 py-1.5 rounded-lg text-[10px] font-black bg-green-500 text-white">ВСЕ ПОЛЯ</button>
            <button className="px-4 py-1.5 rounded-lg text-[10px] font-black text-slate-400">ПОЛЕ 1</button>
          </div>
          <div className="flex gap-2">
            <Button className={`bg-white text-slate-800 border text-[10px] font-bold h-9 px-4 rounded-lg ${drawingEnabled ? 'bg-green-100 border-green-500' : ''}`} onClick={() => setDrawingEnabled(prev => !prev)}>
              {drawingEnabled ? <><X className="h-3 w-3 mr-1 text-red-500" /> ОТМЕНА</> : <><Plus className="h-3 w-3 mr-1 text-green-500" /> ДОБАВИТЬ ПОЛЕ</>}
            </Button>
            <div className="flex items-center gap-2 bg-white px-3 rounded-lg border text-[9px] font-black text-green-600 shadow-sm">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" /> АВТОПОЛИВ ВКЛЮЧЕН
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-3 bg-white rounded-2xl overflow-hidden border shadow-sm h-[350px] relative">
            <div className="p-3 border-b text-[10px] font-black text-slate-400 uppercase flex justify-between items-center">
              <span>Карта полей</span>
              {drawingEnabled && <span className="text-[8px] bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1"><Save className="h-3 w-3" /> Нарисуйте полигон и введите название</span>}
            </div>
            <OverviewMap fields={fields} drawingEnabled={drawingEnabled} onPolygonCreated={handlePolygonCreated} />
          </div>
          <div className="bg-white rounded-2xl p-5 border shadow-sm">
            <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 flex items-center gap-2"><Cloud className="h-4 w-4" /> Погода на 7 дней</h3>
            <div className="space-y-4">
              {["Пн", "Вт", "Ср", "Чт", "Пт"].map((d, i) => (
                <div key={i} className="flex justify-between text-xs font-bold"><span>{d}</span><Sun className="h-4 w-4 text-orange-400" /><span>28°</span><span className="text-blue-500">0мм</span></div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border shadow-sm space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2"><Activity className="h-4 w-4 text-green-500" /> Статус системы</h3>
            <div className="bg-green-50/50 p-4 rounded-xl border border-green-100">
              <p className="text-[10px] font-black text-green-700">{irrigatingFieldId ? `ПОЛИВАЕТ СЕЙЧАС: ${fields.find(f => f.id === irrigatingFieldId)?.name || ''}` : "АВТОПОЛИВ ОЖИДАЕТ"}</p>
              <p className="text-xs text-green-600 font-medium tracking-tight">Осталось полить 6 га - Поле 1</p>
            </div>
            <div className="space-y-4">
              {fields.map((f) => (
                <div key={f.id} className="border-b pb-3 last:border-0">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black cursor-pointer hover:text-green-600" onClick={() => navigate(`/field/${f.id}`)}>{f.name}</span>
                      <div className="flex gap-1">
                        <button onClick={() => startIrrigation(f.id, f.name)} className="p-1 bg-green-100 rounded-full hover:bg-green-200 transition" title="Начать полив"><Play className="h-3 w-3 text-green-700" /></button>
                        <button onClick={() => stopIrrigation(f.id, f.name)} className="p-1 bg-red-100 rounded-full hover:bg-red-200 transition" title="Остановить полив"><Square className="h-3 w-3 text-red-700" /></button>
                      </div>
                    </div>
                    <span className="text-[10px] font-black">{Math.round(f.moisture * 100)}%</span>
                  </div>
                  <Progress value={f.moisture * 100} className="h-1.5 bg-slate-100" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border shadow-sm space-y-6 text-center">
            <h3 className="text-[10px] font-black text-slate-400 uppercase text-left tracking-wider">Расход и экономия</h3>
            <div className="flex justify-around">
              <div><p className="text-2xl font-black italic">984 м³</p><p className="text-[8px] font-bold text-slate-400 uppercase">Этот сезон</p></div>
              <div><p className="text-2xl font-black text-slate-300 italic">1560 м³</p><p className="text-[8px] font-bold text-slate-400 uppercase">Прошлый сезон</p></div>
            </div>
            <div className="bg-green-50 py-8 rounded-2xl border border-green-100 relative overflow-hidden">
              <span className="text-5xl font-black text-green-500 italic">-37%</span>
              <p className="text-[10px] font-black text-green-600/60 uppercase">Экономия воды</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border shadow-sm space-y-4">
            <h3 className="text-[10px] font-black text-slate-400 uppercase flex items-center gap-2"><MapIcon className="h-4 w-4 text-blue-500" /> Выбор зоны для AI анализа</h3>
            <div className="h-[250px] overflow-hidden rounded-xl border">
              <DrawingMap onAreaSelected={setSelectedArea} />
            </div>
            <SmartForecast selectedArea={selectedArea} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;