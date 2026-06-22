import singleLineTextDefinition from "../fields/SingleLineText/definition";
import { multiLineTextDefinition } from "../fields/MultiLineText/definition";
import { numberDefinition } from "../fields/Number";
import { dateDefinition } from "../fields/Date";
import type { FieldDefinition, FieldType } from "../types/field.types";
import { singleSelectDefinition } from "../fields/SingleSelect";
import { multiSelectDefinition } from "../fields/MultiSelect";
import { fileUploadDefinition } from "../fields/FileUpload";
import { sectionHeaderDefinition } from "../fields/SectionHeader/definition";
import { calculationDefinition } from "../fields/Calculation/definition";

export const fieldRegistry = {
  section_header: sectionHeaderDefinition,
  single_line_text: singleLineTextDefinition,
  number: numberDefinition,
  multi_line_text: multiLineTextDefinition,
  date: dateDefinition,
  single_select: singleSelectDefinition,
  multi_select: multiSelectDefinition,
  file_upload: fileUploadDefinition,
  calculation: calculationDefinition,
} satisfies Partial<Record<FieldType, FieldDefinition>>;

export const getFieldDefinition = (type: FieldType): FieldDefinition => {
  const definition = fieldRegistry[type];

  if (!definition) {
    throw new Error(`No field registered for type: ${type}`);
  }

  return definition;
};
