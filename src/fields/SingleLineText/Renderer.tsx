import type { SingleLineTextField } from "../../types/field.types";

export interface SingleLineTextRendererProps {
  field: SingleLineTextField;
}

export const SingleLineTextRenderer = ({ field }: SingleLineTextRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">{field.label}</label>

      <input
        type="text"
        placeholder={field.placeholder}
        className="w-full rounded border p-2"
        disabled
      />
    </div>
  );
};
