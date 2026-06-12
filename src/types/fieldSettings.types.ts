import type { Field } from "./field.types";

export interface FieldSettingsProps {
  field: Field;
  onUpdateFieldLabel: (fieldId: string, label: string) => void;
}
