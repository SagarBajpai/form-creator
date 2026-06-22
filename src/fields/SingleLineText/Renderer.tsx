import type {
  FieldRendererProps,
  SingleLineTextField,
} from "../../types/field.types";

export const SingleLineTextRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<SingleLineTextField>) => {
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
          type="text"
          value={(value as string) ?? ""}
          onChange={(event) => {
            onChange(event.target.value);
          }}
          placeholder={field.placeholder}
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
