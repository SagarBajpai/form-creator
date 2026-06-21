import type {
  FieldRendererProps,
  MultiLineTextField,
} from "../../types/field.types";

export const MultiLineTextRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<MultiLineTextField>) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <textarea
        rows={field.rows ?? 4}
        value={(value as string) ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={field.placeholder}
        className={`w-full rounded-lg border px-3 py-2 ${
          error ? "border-red-500" : "border-slate-300"
        }`}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
