import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { DateField } from "../../types/field.types";
import { ConditionsSection } from "../../components/ConditionsSection/ConditionsSection";

type DateSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: DateField;
};

export const DateSettings = ({
  field,
  fields,
  onUpdateField,
}: DateSettingsProps) => {
  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Label
        </label>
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
      <div className="border-t pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Date Options
        </h3>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          value={field.description ?? ""}
          onChange={(event) => {
            onUpdateField(field.id, {
              description: event.target.value,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={field.required ?? false}
            onChange={(event) => {
              onUpdateField(field.id, {
                required: event.target.checked,
              });
            }}
          />
          Required
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={field.hidden ?? false}
            onChange={(event) => {
              onUpdateField(field.id, {
                hidden: event.target.checked,
              });
            }}
          />
          Hidden by default
        </label>
      </div>

      <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
        <input
          type="checkbox"
          checked={field.prefillToday ?? false}
          onChange={(event) => {
            onUpdateField(field.id, {
              prefillToday: event.target.checked,
            });
          }}
        />
        Prefill today's date
      </label>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Min Date
          </label>
          <input
            type="date"
            value={field.minDate ?? ""}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            onChange={(event) => {
              const value = event.target.value;
              onUpdateField(field.id, {
                minDate: value,
              });
            }}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Max Date
          </label>
          <input
            type="date"
            value={field.maxDate ?? ""}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            onChange={(event) => {
              const value = event.target.value;
              onUpdateField(field.id, {
                maxDate: value,
              });
            }}
          />
        </div>
      </div>
      <ConditionsSection
        field={field}
        fields={fields}
        onUpdateField={onUpdateField}
      />
    </div>
  );
};
