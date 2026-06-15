import type { MultiSelectField } from "../../types/field.types";

export interface MultiSelectRendererProps {
  field: MultiSelectField;
}

export const MultiSelectRenderer = ({ field }: MultiSelectRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && <p className="text-sm text-slate-500">{field.description}</p>}

      <div className="space-y-2">
        {field.options.map((option) => (
          <label key={option.id} className="flex items-center gap-2">
            <input type="checkbox" />
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
};
