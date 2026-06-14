import { FIELD_METADATA } from "../../constants/fieldLabels";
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
        <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-white">
          <div className="text-center">
            <h2 className="text-lg font-semibold">Start Building</h2>

            <p className="mt-2 text-slate-500">Select a field from the left panel.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="rounded-xl bg-white shadow-sm">
      <div className="mx-auto max-w-3xl space-y-4 p-6">
        {fields.map((field) => {
          const isSelected = selectedFieldId === field.id;

          return (
            <button
              key={field.id}
              type="button"
              onClick={() => onSelectField(field.id)}
              className={`
          w-full
          rounded-xl
          border
          bg-white
          p-4
          text-left
          shadow-sm
          transition-all
          cursor-pointer
          ${isSelected ? "border-indigo-500 ring-2 ring-indigo-100" : "border-slate-200"}
        `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-slate-900">{field.label}</h3>

                  <p className="mt-1 text-xs text-slate-400">{field.key}</p>
                </div>

                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                  {FIELD_METADATA[field.type].name}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </main>
  );
};
