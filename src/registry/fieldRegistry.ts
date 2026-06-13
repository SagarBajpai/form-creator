import type { ComponentType } from "react";
import singleLineTextDefinition from "../fields/SingleLineText/definition";
import { numberDefinition } from "../fields/Number";
import type { Field, FieldType } from "../types/field.types";
import type { FieldSettingsProps } from "../types/fieldSettings.types";

export interface FieldDefinition {
  type: FieldType;
  createDefaultField: () => Field;
  Renderer: ComponentType<{ field: Field }>;
  Settings: ComponentType<FieldSettingsProps>;
}

export const fieldRegistry = {
  single_line_text: singleLineTextDefinition,
  number: numberDefinition,
} satisfies Partial<Record<FieldType, FieldDefinition>>;

export const getFieldDefinition = (type: FieldType): FieldDefinition => {
  const definition = fieldRegistry[type];

  if (!definition) {
    throw new Error(`No field registered for type: ${type}`);
  }

  return definition;
};
