import type { DateField, FieldRendererProps } from "../../types/field.types";

export const DateRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<DateField>) => {
  const inputValue =
    typeof value === "string"
      ? value
      : field.prefillToday
        ? new Date().toISOString().split("T")[0]
        : "";

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <input
        type="date"
        value={inputValue}
        min={field.minDate}
        max={field.maxDate}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-lg border px-3 py-2 ${
          error ? "border-red-500" : "border-slate-300"
        }`}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
