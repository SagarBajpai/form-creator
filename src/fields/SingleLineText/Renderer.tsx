import type { SingleLineTextField } from "../../types/field.types";

export interface SingleLineTextRendererProps {
  field: SingleLineTextField;
}

export const SingleLineTextRenderer = ({ field }: SingleLineTextRendererProps) => {
  return (
    <div className="space-y-2 cursor-pointer">
      <label className="block cursor-pointer text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
        <p className="text-sm text-slate-400">{field.placeholder || "No placeholder configured"}</p>
      </label>
    </div>
  );
};
