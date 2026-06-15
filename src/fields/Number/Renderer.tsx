import type { NumberField } from "../../types/field.types";

export interface NumberRendererProps {
  field: NumberField;
}

export const NumberRenderer = ({ field }: NumberRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && <p className="text-sm text-slate-500">{field.description}</p>}

      <input
        type="number"
        placeholder={field.placeholder}
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      />
    </div>
  );
};
