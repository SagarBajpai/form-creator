import type { Field, FieldType } from "../types/field.types";

export interface FieldDefinition {
  type: FieldType;

  createDefaultField: () => Field;
}

export const fieldRegistry = new Map<FieldType, FieldDefinition>();

export const registerField = (definition: FieldDefinition) => {
  fieldRegistry.set(definition.type, definition);
};

export const getFieldDefinition = (type: FieldType) => {
  const definition = fieldRegistry.get(type);

  if (!definition) {
    throw new Error(`No field registered for type: ${type}`);
  }

  return definition;
};
