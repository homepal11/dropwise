import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, MapPin, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n";
import { saveCustomField, type FieldPoint } from "@/lib/fields";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw";
import "leaflet-draw/dist/leaflet.draw.css";

const parseCoords = (value: string): FieldPoint | null => {
  const [lat, lng] = value.split(",").map((item) => Number(item.trim()));
  if (Number.isNaN(lat) || Number.isNaN(lng)) return null;
  return [lat, lng];
};

const AddField = () => {
  const navigate = useNavigate();
  const { t } = useI18n();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const [fieldName, setFieldName] = useState("");
  const [crop, setCrop] = useState("");
  const [coords, setCoords] = useState("");
  const [drawnArea, setDrawnArea] = useState<number | null>(null);
  const [shape, setShape] = useState<FieldPoint[]>([]);
  const parsedCoords = useMemo(() => parseCoords(coords), [coords]);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const geometryUtil = (L as typeof L & { GeometryUtil?: Record<string, any> }).GeometryUtil;
    if (geometryUtil && !geometryUtil.__dropwiseFixedReadableArea) {
      geometryUtil.readableArea = (area: number, isMetric: boolean | string | string[], precision: Record<string, number> = {}) => {
        const merged = { km: 2, ha: 2, m: 0, mi: 2, ac: 2, yd: 0, ...precision };
        if (isMetric) {
          let units = ["ha", "m"];
          const metricType = typeof isMetric;
          if (metricType === "string") units = [isMetric as string];
          else if (metricType !== "boolean") units = isMetric as string[];
          if (area >= 1000000 && units.includes("km")) return `${geometryUtil.formattedNumber(area * 0.000001, merged.km)} km²`;
          if (area >= 10000 && units.includes("ha")) return `${geometryUtil.formattedNumber(area * 0.0001, merged.ha)} ha`;
          return `${geometryUtil.formattedNumber(area, merged.m)} m²`;
        }
        const imperialArea = area / 0.836127;
        if (imperialArea >= 3097600) return `${geometryUtil.formattedNumber(imperialArea / 3097600, merged.mi)} mi²`;
        if (imperialArea >= 4840) return `${geometryUtil.formattedNumber(imperialArea / 4840, merged.ac)} acres`;
        return `${geometryUtil.formattedNumber(imperialArea, merged.yd)} yd²`;
      };
      geometryUtil.__dropwiseFixedReadableArea = true;
    }

    const map = L.map(mapRef.current).setView([51.13, 71.43], 12);
    mapInstance.current = map;
    const primaryColor = `hsl(${getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()})`;
    const shapeOptions = { color: primaryColor, weight: 4, fillOpacity: 0.32, fillColor: primaryColor };

    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      attribution: "Tiles &copy; Esri",
    }).addTo(map);

    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);

    const drawControl = new (L.Control as any).Draw({
      position: "topright",
      draw: {
        polygon: {
          allowIntersection: false,
          showArea: false,
          shapeOptions,
        },
        rectangle: {
          showArea: false,
          shapeOptions,
        },
        circle: false,
        circlemarker: false,
        marker: true,
        polyline: false,
      },
      edit: { featureGroup: drawnItems },
    });
    map.addControl(drawControl);

    const syncLayerState = (layer: L.Layer) => {
      if (layer instanceof L.Polygon) {
        const latlngs = layer.getLatLngs()[0] as L.LatLng[];
        const center = layer.getBounds().getCenter();
        const area = geometryUtil?.geodesicArea ? Math.round(geometryUtil.geodesicArea(latlngs) * 0.01) / 100 : calculateArea(latlngs);
        setCoords(`${center.lat.toFixed(4)}, ${center.lng.toFixed(4)}`);
        setShape(latlngs.map((point) => [point.lat, point.lng] as FieldPoint));
        setDrawnArea(area);
      } else if (layer instanceof L.Marker) {
        const ll = layer.getLatLng();
        setCoords(`${ll.lat.toFixed(4)}, ${ll.lng.toFixed(4)}`);
        setShape([]);
        setDrawnArea(null);
      }
    };

    map.on("draw:created" as any, (e: any) => {
      drawnItems.clearLayers();
      const layer = e.layer;
      if (typeof layer.setStyle === "function") layer.setStyle(shapeOptions);
      drawnItems.addLayer(layer);
      syncLayerState(layer);
    });

    map.on("draw:edited" as any, (e: any) => e.layers.eachLayer((layer: L.Layer) => syncLayerState(layer)));
    map.on("draw:deleted" as any, () => {
      setCoords("");
      setShape([]);
      setDrawnArea(null);
    });

    return () => { map.remove(); mapInstance.current = null; };
  }, []);

  const handleSave = () => {
    if (!fieldName.trim() || !parsedCoords) return;
    saveCustomField({
      name: fieldName.trim(),
      crop: crop.trim() || t("addfield.cropDefault"),
      area: drawnArea ?? 0,
      coords: parsedCoords,
      shape: shape.length >= 3 ? shape : undefined,
    });
    navigate("/dashboard");
  };

  const calculateArea = (latlngs: L.LatLng[]): number => {
    // Shoelace formula approximation in hectares
    let area = 0;
    for (let i = 0; i < latlngs.length; i++) {
      const j = (i + 1) % latlngs.length;
      area += latlngs[i].lat * latlngs[j].lng;
      area -= latlngs[j].lat * latlngs[i].lng;
    }
    area = Math.abs(area) / 2;
    // Very rough conversion: 1 degree ≈ 111km, so area in km² ≈ area * 111 * 111, then / 100 for ha
    return Math.round(area * 111 * 111 * 100) / 100;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/dashboard")} className="p-2 rounded-lg hover:bg-muted">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">{t("dash.addfield")}</h1>
            <p className="text-sm text-muted-foreground">{t("addfield.instructions")}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="dashboard-panel lg:col-span-2 rounded-2xl overflow-hidden">
            <div ref={mapRef} className="h-[500px] w-full" />
          </div>

          <div className="dashboard-panel rounded-2xl p-6 space-y-4 h-fit">
            <h3 className="font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> {t("addfield.data")}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">{t("addfield.name")}</label>
                <Input value={fieldName} onChange={(e) => setFieldName(e.target.value)} placeholder={t("addfield.namePlaceholder")} />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">{t("settings.coords")}</label>
                <Input value={coords} onChange={(e) => setCoords(e.target.value)} placeholder="51.1234, 71.5678" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">{t("settings.crop")}</label>
                <Input value={crop} onChange={(e) => setCrop(e.target.value)} placeholder={t("addfield.cropPlaceholder")} />
              </div>
              {drawnArea !== null && drawnArea > 0 && (
                <div className="p-3 rounded-lg bg-success/10 border border-success/20 text-sm">
                  <span className="font-medium text-success">{t("addfield.area")}:</span> ~{drawnArea} ha
                </div>
              )}
            </div>
            <Button className="w-full gap-2" disabled={!fieldName.trim() || !parsedCoords} onClick={handleSave}>
              <Save className="h-4 w-4" /> {t("settings.save")}
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AddField;
