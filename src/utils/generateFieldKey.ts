import type { Field, FieldType } from "../types/field.types";

const FIELD_KEY_PREFIX: Record<FieldType, string> = {
  single_line_text: "text",
  multi_line_text: "textarea",
  number: "number",
  date: "date",
  single_select: "select",
  multi_select: "multiselect",
  file_upload: "file",
  section_header: "section",
  calculation: "calculation",
};

export const generateFieldKey = (fieldType: FieldType, existingFields: Field[]) => {
  const prefix = FIELD_KEY_PREFIX[fieldType];
  const matchingFields = existingFields.filter((field) => field.type === fieldType);

  const indexes = matchingFields.map((field) => {
    const parts = field.key.split("_");
    const lastPart = parts.at(-1);
    const index = Number(lastPart);
    return Number.isNaN(index) ? 0 : index;
  });

  const highestIndex = Math.max(0, ...indexes);

  const nextIndex = highestIndex + 1;
  return `${prefix}_${nextIndex}`;
};
