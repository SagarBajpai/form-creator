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
  const selectedValue = typeof value === "string" ? value : "";

  const displayType = field.displayType ?? "dropdown";

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      {displayType === "dropdown" && (
        <select
          value={selectedValue}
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
      )}

      {displayType === "radio" && (
        <div className="space-y-2">
          {field.options.map((option) => (
            <label key={option.id} className="flex items-center gap-2">
              <input
                type="radio"
                checked={selectedValue === option.value}
                onChange={() => onChange(option.value)}
              />

              {option.label}
            </label>
          ))}
        </div>
      )}

      {displayType === "tiles" && (
        <div className="flex flex-wrap gap-2">
          {field.options.map((option) => {
            const selected = selectedValue === option.value;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onChange(option.value)}
                className={`rounded-lg border px-4 py-2 text-sm transition ${
                  selected
                    ? "border-black bg-black text-white"
                    : "border-slate-300 hover:border-slate-500"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
