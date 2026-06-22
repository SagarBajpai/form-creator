import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { FileUploadField } from "../../types/field.types";
import { ConditionsSection } from "../../components/ConditionsSection/ConditionsSection";

type FileUploadSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: FileUploadField;
};

export const FileUploadSettings = ({
  field,
  fields,
  onUpdateField,
}: FileUploadSettingsProps) => {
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

      <div className="border-t pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          File Upload Options
        </h3>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Allowed file types
        </label>

        <input
          value={(field.allowedFileTypes ?? []).join(",")}
          onChange={(event) => {
            const allowedFileTypes = event.target.value
              .split(",")
              .map((value) => value.trim())
              .filter(Boolean);

            onUpdateField(field.id, {
              allowedFileTypes,
            });
          }}
          placeholder=".pdf,.jpg,.png"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <p className="mt-1 text-xs text-slate-500">
          Comma-separated extensions. Leave blank to accept any file.
        </p>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Max number of files
        </label>

        <input
          type="number"
          min={1}
          value={field.maxFiles ?? ""}
          onChange={(event) => {
            const value = event.target.value;

            if (value === "") {
              onUpdateField(field.id, {
                maxFiles: undefined,
              });
              return;
            }

            const numericValue = Number(value);

            onUpdateField(field.id, {
              maxFiles: Math.max(1, numericValue),
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Max file size (MB)
        </label>

        <input
          type="number"
          min={1}
          value={field.maxFileSizeMb ?? ""}
          onChange={(event) => {
            const value = event.target.value;

            if (value === "") {
              onUpdateField(field.id, {
                maxFileSizeMb: undefined,
              });
              return;
            }

            const numericValue = Number(value);

            onUpdateField(field.id, {
              maxFileSizeMb: Math.max(1, numericValue),
            });
          }}
          placeholder="10"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <p className="mt-1 text-xs text-slate-500">
          Leave blank for no size restriction.
        </p>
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
          rows={3}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <ConditionsSection
        field={field}
        fields={fields}
        onUpdateField={onUpdateField}
      />
    </div>
  );
};
