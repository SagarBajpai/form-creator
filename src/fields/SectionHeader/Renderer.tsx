import type { SectionHeaderField } from "../../types/field.types";

export interface SectionHeaderRendererProps {
  field: SectionHeaderField;
}

export const SectionHeaderRenderer = ({ field }: SectionHeaderRendererProps) => {
  return (
    <div className="space-y-2">
      <h2 className="text-xl font-semibold text-slate-900">{field.label}</h2>

      {field.subtitle && <p className="text-sm text-slate-500">{field.subtitle}</p>}
    </div>
  );
};
