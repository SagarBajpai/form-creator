import type { MultiLineTextField } from "../../types/field.types";

export interface MultiLineTextRendererProps {
  field: MultiLineTextField;
}

export const MultiLineTextRenderer = ({ field }: MultiLineTextRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && <p className="text-sm text-slate-500">{field.description}</p>}

      <textarea
        rows={4}
        placeholder={field.placeholder}
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      />
    </div>
  );
};
