import type { NumberField } from "../../types/field.types";

export interface NumberRendererProps {
  field: NumberField;
}

export const NumberRenderer = ({ field }: NumberRendererProps) => {
  return (
    <div className="space-y-2 cursor-pointer">
      <label className="block text-sm font-medium cursor-pointer">{field.label}</label>
    </div>
  );
};
