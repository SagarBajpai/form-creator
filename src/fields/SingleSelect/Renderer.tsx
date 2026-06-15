import type { SingleSelectField } from "../../types/field.types";

export interface SingleSelectRendererProps {
  field: SingleSelectField;
}

export const SingleSelectRenderer = ({ field }: SingleSelectRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && <p className="text-sm text-slate-500">{field.description}</p>}

      <select className="w-full rounded-lg border border-slate-300 px-3 py-2">
        <option value="">Select an option</option>

        {field.options.map((option) => (
          <option key={option.id} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};
