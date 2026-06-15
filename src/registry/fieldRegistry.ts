import type { ComponentType } from "react";
import singleLineTextDefinition from "../fields/SingleLineText/definition";
import { multiLineTextDefinition } from "../fields/MultiLineText/definition";
import { numberDefinition } from "../fields/Number";
import { dateDefinition } from "../fields/Date";
import type { Field, FieldType } from "../types/field.types";
import { singleSelectDefinition } from "../fields/SingleSelect";
import { multiSelectDefinition } from "../fields/MultiSelect";
import { fileUploadDefinition } from "../fields/FileUpload";
import { sectionHeaderDefinition } from "../fields/SectionHeader/definition";

export interface FieldDefinition {
  type: FieldType;
  createDefaultField: () => Field;
  Renderer: ComponentType<{ field: Field }>;
  Settings: ComponentType<{ field: Field }>;
}

export const fieldRegistry = {
  section_header: sectionHeaderDefinition,
  single_line_text: singleLineTextDefinition,
  number: numberDefinition,
  multi_line_text: multiLineTextDefinition,
  date: dateDefinition,
  single_select: singleSelectDefinition,
  multi_select: multiSelectDefinition,
  file_upload: fileUploadDefinition,
} satisfies Partial<Record<FieldType, FieldDefinition>>;

export const getFieldDefinition = (type: FieldType): FieldDefinition => {
  const definition = fieldRegistry[type];

  if (!definition) {
    throw new Error(`No field registered for type: ${type}`);
  }

  return definition;
};
