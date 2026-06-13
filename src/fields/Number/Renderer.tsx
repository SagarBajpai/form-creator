import type { NumberField } from "../../types/field.types";

export interface NumberRendererProps {
  field: NumberField;
}

export const NumberRenderer = ({ field }: NumberRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">{field.label}</label>

      <input type="number" disabled className="w-full rounded border p-2" />
    </div>
  );
};
