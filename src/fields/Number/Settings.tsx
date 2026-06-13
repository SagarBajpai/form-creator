import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { NumberField } from "../../types/field.types";

type NumberSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: NumberField;
};

export const NumberSettings = ({ field, onUpdateFieldLabel }: NumberSettingsProps) => {
  const handleLabelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const label = event.target.value;

    onUpdateFieldLabel(field.id, label);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm">Label</label>

        <input
          type="text"
          value={field.label}
          onChange={handleLabelChange}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">Min</label>

        <input
          type="number"
          value={field.min ?? ""}
          disabled
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm">Max</label>

        <input
          type="number"
          value={field.max ?? ""}
          disabled
          className="w-full rounded border p-2"
        />
      </div>
    </div>
  );
};
