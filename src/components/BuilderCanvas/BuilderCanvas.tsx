import { getFieldDefinition } from "../../registry/fieldRegistry";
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
        {fields.map((field) => {
          const definition = getFieldDefinition(field.type);
          const Renderer = definition.Renderer;
          const isSelected = selectedFieldId === field.id;
          return (
            <div
              key={field.id}
              onClick={() => onSelectField(field.id)}
              className={`cursor-pointer rounded-lg border p-4 ${isSelected ? "border-blue-500" : ""}`}
            >
              <Renderer field={field} />
            </div>
          );
        })}
      </div>
    </main>
  );
};
