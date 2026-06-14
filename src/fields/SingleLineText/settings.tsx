import type { SingleLineTextField } from "../../types/field.types";
import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import { ConditionsSection } from "../../components/ConditionsSection/ConditionsSection";

type SingleLineTextSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: SingleLineTextField;
};

export const SingleLineTextSettings = ({
  field,
  fields,
  onUpdateField,
}: SingleLineTextSettingsProps) => {
  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Label</label>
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
          Single Line Text Options
        </h3>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Placeholder</label>

        <input
          value={field.placeholder ?? ""}
          onChange={(event) => {
            onUpdateField(field.id, {
              placeholder: event.target.value,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>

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

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Min Length</label>
          <input
            type="number"
            value={field.minLength ?? ""}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            onChange={(event) => {
              const value = event.target.value;
              onUpdateField(field.id, {
                minLength: value === "" ? undefined : Number(value),
              });
            }}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Max Length</label>
          <input
            type="number"
            value={field.maxLength ?? ""}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            onChange={(event) => {
              const value = event.target.value;
              onUpdateField(field.id, {
                maxLength: value === "" ? undefined : Number(value),
              });
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Prefix</label>
          <input
            value={field.prefix ?? ""}
            onChange={(event) => {
              onUpdateField(field.id, {
                prefix: event.target.value,
              });
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Suffix</label>
          <input
            value={field.suffix ?? ""}
            onChange={(event) => {
              onUpdateField(field.id, {
                suffix: event.target.value,
              });
            }}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <ConditionsSection field={field} fields={fields} onUpdateField={onUpdateField} />
    </div>
  );
};
