import type { FieldType } from "../../types/field.types";

export interface BuilderSidebarProps {
  onAddField: (fieldType: FieldType) => void;
}

export const BuilderSidebar = ({ onAddField }: BuilderSidebarProps) => {
  return (
    <aside className="border-r p-4">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">Fields</h2>
      <div className="flex flex-col gap-2">
        <button onClick={() => onAddField("single_line_text")}>Single Line Text</button>
        <button type="button" onClick={() => onAddField("number")}>
          Number
        </button>
        <button className="w-full rounded border p-2 text-left">Date</button>
      </div>
    </aside>
  );
};
