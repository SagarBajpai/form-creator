import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { SectionHeaderField } from "../../types/field.types";

type SectionHeaderSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: SectionHeaderField;
};

export const SectionHeaderSettings = ({ field, onUpdateField }: SectionHeaderSettingsProps) => {
  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>

        <input
          value={field.label}
          onChange={(event) => {
            onUpdateField(field.id, {
              label: event.target.value,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Subtitle</label>
        <textarea
          rows={3}
          value={field.subtitle ?? ""}
          onChange={(event) => {
            onUpdateField(field.id, {
              subtitle: event.target.value,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
    </div>
  );
};
