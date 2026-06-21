import type { FieldRendererProps, NumberField } from "../../types/field.types";

export const NumberRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<NumberField>) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && <p className="text-sm text-slate-500">{field.description}</p>}

      <input
        type="number"
        value={(value as number | undefined) ?? ""}
        onChange={(event) => {
          const nextValue = event.target.value;

          onChange(nextValue === "" ? undefined : Number(nextValue));
        }}
        placeholder={field.placeholder}
        className={`w-full rounded-lg border px-3 py-2 ${
          error ? "border-red-500 focus:border-red-500" : "border-slate-300"
        }`}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
