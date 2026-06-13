import type { SingleLineTextField } from "../../types/field.types";

export interface SingleLineTextRendererProps {
  field: SingleLineTextField;
}

export const SingleLineTextRenderer = ({ field }: SingleLineTextRendererProps) => {
  return (
    <div className="space-y-2 cursor-pointer">
      <label className="block text-sm font-medium cursor-pointer">{field.label}</label>
    </div>
  );
};
