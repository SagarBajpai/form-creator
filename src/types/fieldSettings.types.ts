import type { Field, FieldUpdates } from "./field.types";

export interface FieldSettingsProps {
  field: Field;
  onUpdateField: (fieldId: string, updates: FieldUpdates) => void;
}
