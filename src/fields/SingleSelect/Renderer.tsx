import type {
  FieldRendererProps,
  SingleSelectField,
} from "../../types/field.types";

export const SingleSelectRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<SingleSelectField>) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <select
        value={(value as string) ?? ""}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-lg border px-3 py-2 ${
          error ? "border-red-500" : "border-slate-300"
        }`}
      >
        <option value="">Select an option</option>

        {field.options.map((option) => (
          <option key={option.id} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
