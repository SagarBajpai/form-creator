import { getFieldDefinition } from "../../registry/fieldRegistry";
import type { Field, FieldUpdates } from "../../types/field.types";

export interface BuilderPropertiesProps {
  field: Field | null;
  fields: Field[];
  onUpdateField: (fieldId: string, updates: FieldUpdates) => void;
  onDeleteField: (fieldId: string) => void;
}

export const BuilderProperties = ({
  field,
  fields,
  onUpdateField,
  onDeleteField,
}: BuilderPropertiesProps) => {
  if (!field) {
    return (
      <aside className=" p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Properties</h2>
        <p className="mt-4 text-sm text-gray-500">Select a field to edit</p>
      </aside>
    );
  }

  const definition = getFieldDefinition(field.type);

  const Settings = definition.Settings;

  return (
    <aside className="rounded-xl bg-white p-6 shadow-sm overflow-y-auto max-h-[calc(100vh-120px)]">
      <h2 className="mb-6 text-xs font-semibold uppercase tracking-wide">Field Settings</h2>

      <div className="mt-4">
        <Settings field={field} fields={fields} onUpdateField={onUpdateField} />
      </div>

      <div className="mt-8 border-t pt-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-red-500">
          Danger Zone
        </p>

        <button
          type="button"
          onClick={() => onDeleteField(field.id)}
          className="rounded-lg border border-red-500 px-4 py-2 text-red-500 cursor-pointer"
        >
          Delete Field
        </button>
      </div>
    </aside>
  );
};
