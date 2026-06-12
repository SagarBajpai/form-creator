import { useMemo, useState } from "react";
import type { Field, FieldType } from "../types/field.types";
import { getFieldDefinition } from "../registry/fieldRegistry";

export const useBuilder = (initialFields: Field[] = []) => {
  const [fields, setFields] = useState<Field[]>(initialFields);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const selectedField = useMemo(
    () => fields.find((field) => field.id === selectedFieldId) ?? null,
    [fields, selectedFieldId],
  );

  const addField = (fieldType: FieldType) => {
    const definition = getFieldDefinition(fieldType);
    const newField = definition.createDefaultField();
    setFields((previousFields) => [...previousFields, newField]);
    setSelectedFieldId(newField.id);
  };

  return {
    fields,
    selectedFieldId,
    selectedField,
    addField,
    setFields,
    setSelectedFieldId,
  };
};
