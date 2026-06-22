import type {
  CalculationField,
  FieldRendererProps,
} from "../../types/field.types";

export const CalculationRenderer = ({
  field,
  value,
}: FieldRendererProps<CalculationField>) => {
  const result = typeof value === "number" ? value : 0;
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium">{field.label}</label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
        <div className="mb-2 text-xs font-semibold uppercase text-slate-500">
          {field.aggregationType}
        </div>

        {field.sourceFieldIds.length > 0 && (
          <div className="mb-3 text-sm text-slate-600">
            {field.sourceFieldIds.length} source field
            {field.sourceFieldIds.length > 1 ? "s" : ""}
          </div>
        )}

        <div className="text-xl font-semibold">{result}</div>
      </div>
    </div>
  );
};
