import type { Field } from "../../types/field.types";

export interface BuilderCanvasProps {
  fields: Field[];
  selectedFieldId: string | null;
  onSelectField: (fieldId: string) => void;
}

export const BuilderCanvas = ({ fields, selectedFieldId, onSelectField }: BuilderCanvasProps) => {
  if (fields.length === 0) {
    return (
      <main className="p-6">
        <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
          <p className="text-gray-500">Add a field from the left panel</p>
        </div>
      </main>
    );
  }

  return (
    <main className="p-6">
      <div className="space-y-3">
        {fields.map((field) => (
          <div
            key={field.id}
            className={`rounded-lg border p-4 cursor-pointer ${
              selectedFieldId === field.id ? "border-blue-500" : ""
            }`}
            onClick={() => onSelectField(field.id)}
          >
            <div className="font-medium">{field.label}</div>
            <div className="mt-1 text-sm text-gray-500">{field.type}</div>
          </div>
        ))}
      </div>
    </main>
  );
};
