import type {
  Field,
  NumberField,
  SingleLineTextField,
} from "../types/field.types";

export const formatFieldValue = (field: Field, value: unknown): string => {
  if (value === null || value === undefined) {
    return "";
  }

  console.log("field.type : ", field.type, "value : ", value);
  switch (field.type) {
    case "single_line_text":
    case "number": {
      const typedField = field as SingleLineTextField | NumberField;

      return `${typedField.prefix ?? ""}${value}${typedField.suffix ?? ""}`;
    }

    default:
      return String(value);
  }
};
