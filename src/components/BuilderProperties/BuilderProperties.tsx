import { getFieldDefinition } from "../../registry/fieldRegistry";
import type { Field } from "../../types/field.types";

export interface BuilderPropertiesProps {
  field: Field | null;

  onUpdateFieldLabel: (fieldId: string, label: string) => void;

  onDeleteField: (fieldId: string) => void;
}

export const BuilderProperties = ({
  field,
  onUpdateFieldLabel,
  onDeleteField,
}: BuilderPropertiesProps) => {
  if (!field) {
    return (
      <aside className="border-l p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Properties</h2>

        <p className="mt-4 text-sm text-gray-500">Select a field to edit</p>
      </aside>
    );
  }

  const definition = getFieldDefinition(field.type);

  const Settings = definition.Settings;

  return (
    <aside className="border-l p-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide">Properties</h2>

      <div className="mt-4">
        <Settings field={field} onUpdateFieldLabel={onUpdateFieldLabel} />
      </div>

      <button
        type="button"
        onClick={() => onDeleteField(field.id)}
        className="mt-6 rounded border border-red-500 px-3 py-2"
      >
        Delete Field
      </button>
    </aside>
  );
};
