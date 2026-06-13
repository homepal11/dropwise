export type FieldStatus = "normal" | "warning" | "critical";
export type FieldPoint = [number, number];

export type FieldRecord = {
  id: string;
  name: string;
  moisture: number;
  status: FieldStatus;
  area: number;
  crop: string;
  phase?: string;
  coords: FieldPoint;
  shape?: FieldPoint[];
  isCustom?: boolean;
};

type Translator = (key: string) => string;

const STORAGE_KEY = "dropwise-custom-fields";

const getDefaultFields = (t: Translator): FieldRecord[] => [
  {
    id: "1",
    name: t("field.default.1"),
    moisture: 67,
    status: "normal",
    area: 45,
    crop: t("crop.wheat"),
    phase: t("field.phase.flowering"),
    coords: [51.14, 71.4],
  },
  {
    id: "2",
    name: t("field.default.2"),
    moisture: 39,
    status: "warning",
    area: 32,
    crop: t("crop.corn"),
    phase: t("field.phase.vegetation"),
    coords: [51.12, 71.44],
  },
  {
    id: "3",
    name: t("field.default.3"),
    moisture: 15,
    status: "critical",
    area: 28,
    crop: t("crop.cotton"),
    phase: t("field.phase.growth"),
    coords: [51.1, 71.42],
  },
];

const readStoredFields = (): FieldRecord[] => {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeStoredFields = (fields: FieldRecord[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(fields));
};

const getStatusFromMoisture = (moisture: number): FieldStatus => {
  if (moisture < 25) return "critical";
  if (moisture < 45) return "warning";
  return "normal";
};

export const getCustomFields = () => readStoredFields();

export const getAllFields = (t: Translator) => [...getDefaultFields(t), ...getCustomFields()];

export const getFieldById = (id: string, t: Translator) => getAllFields(t).find((field) => field.id === id);

export const saveCustomField = ({
  name,
  crop,
  area,
  coords,
  shape,
}: {
  name: string;
  crop: string;
  area: number;
  coords: FieldPoint;
  shape?: FieldPoint[];
}) => {
  const moisture = 52;
  const nextField: FieldRecord = {
    id: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `field-${Date.now()}`,
    name,
    crop,
    area,
    coords,
    shape,
    moisture,
    status: getStatusFromMoisture(moisture),
    phase: "",
    isCustom: true,
  };

  const stored = readStoredFields();
  writeStoredFields([...stored, nextField]);
  return nextField;
};