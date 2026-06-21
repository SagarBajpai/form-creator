import type {
  FieldRendererProps,
  MultiSelectField,
} from "../../types/field.types";

export const MultiSelectRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<MultiSelectField>) => {
  const selectedValues = (value as string[]) ?? [];

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <div className="space-y-2">
        {field.options.map((option) => {
          const checked = selectedValues.includes(option.value);

          return (
            <label key={option.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => {
                  if (event.target.checked) {
                    onChange([...selectedValues, option.value]);
                    return;
                  }

                  onChange(
                    selectedValues.filter((value) => value !== option.value),
                  );
                }}
              />

              {option.label}
            </label>
          );
        })}
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
