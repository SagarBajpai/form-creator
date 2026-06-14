import type { Field, FieldUpdates } from "./field.types";

export interface FieldSettingsProps {
  field: Field;
  fields: Field[];
  onUpdateField: (fieldId: string, updates: FieldUpdates) => void;
}
