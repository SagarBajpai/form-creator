import type { FieldRendererProps, NumberField } from "../../types/field.types";

export const NumberRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<NumberField>) => {
  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;

    if (!rawValue) {
      onChange("");
      return;
    }

    const numericValue = Number(rawValue);
    const decimalPlaces = field.decimalPlaces ?? 0;

    onChange(Number(numericValue.toFixed(decimalPlaces)));
  };
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <div
        className={`flex items-center overflow-hidden rounded-lg border ${
          error ? "border-red-500" : "border-slate-300"
        }`}
      >
        {field.prefix && (
          <div className="border-r bg-slate-50 px-3 py-2 text-sm text-slate-600">
            {field.prefix}
          </div>
        )}

        <input
          type="number"
          value={(value as number | undefined) ?? ""}
          onChange={handleOnChange}
          placeholder={field.placeholder}
          min={field.min}
          max={field.max}
          step={
            field.decimalPlaces !== undefined
              ? 1 / Math.pow(10, field.decimalPlaces)
              : "any"
          }
          className="flex-1 px-3 py-2 outline-none"
        />

        {field.suffix && (
          <div className="border-l bg-slate-50 px-3 py-2 text-sm text-slate-600">
            {field.suffix}
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
