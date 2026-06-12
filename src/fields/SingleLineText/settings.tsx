import type { SingleLineTextField } from "../../types/field.types";
import type { FieldSettingsProps } from "../../types/fieldSettings.types";

type SingleLineTextSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: SingleLineTextField;
};

export const SingleLineTextSettings = ({
  field,
  onUpdateFieldLabel,
}: SingleLineTextSettingsProps) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm">Label</label>

        <input
          value={field.label}
          onChange={(event) => onUpdateFieldLabel(field.id, event.target.value)}
          className="w-full rounded border p-2"
        />
      </div>
    </div>
  );
};
