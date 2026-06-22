import { FIELD_METADATA } from "../../constants/fieldLabels";
import type { FieldType } from "../../types/field.types";
import { fieldRegistry } from "../../registry/fieldRegistry";

export interface BuilderSidebarProps {
  onAddField: (fieldType: FieldType) => void;
}

const FieldButton = ({
  fieldType,
  onAddField,
}: {
  fieldType: FieldType;
  onAddField: (fieldType: FieldType) => void;
}) => {
  const Icon = FIELD_METADATA[fieldType].icon;
  return (
    <button
      onClick={() => onAddField(fieldType)}
      className="w-full rounded-lg border bg-white px-4 py-3 text-left text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md flex items-center gap-2"
    >
      <Icon className="h-4 w-4" />
      <span className="text-sm font-medium">
        {FIELD_METADATA[fieldType].name}
      </span>
    </button>
  );
};

export const BuilderSidebar = ({ onAddField }: BuilderSidebarProps) => {
  const registeredFields = Object.values(fieldRegistry);
  return (
    <aside className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
        Fields
      </h2>
      <div className="flex flex-col gap-2">
        {registeredFields.map((field, index) => (
          <FieldButton
            key={index}
            fieldType={field.type}
            onAddField={onAddField}
          />
        ))}
      </div>
    </aside>
  );
};
