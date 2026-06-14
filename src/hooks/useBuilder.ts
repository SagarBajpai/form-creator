import { useMemo, useState } from "react";

import { getFieldDefinition } from "../registry/fieldRegistry";
import type { Field, FieldType, FieldUpdates } from "../types/field.types";
import { generateFieldKey } from "../utils/generateFieldKey";

export const useBuilder = (initialFields?: Field[]) => {
  const [fields, setFields] = useState<Field[]>(() => initialFields ?? []);

  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const selectedField = useMemo(() => {
    const matchingField = fields.find((field) => field.id === selectedFieldId) ?? null;

    return matchingField;
  }, [fields, selectedFieldId]);

  const addField = (fieldType: FieldType) => {
    const definition = getFieldDefinition(fieldType);

    const newField = definition.createDefaultField();

    newField.key = generateFieldKey(fieldType, fields);

    setFields((previousFields) => {
      const updatedFields = [...previousFields, newField];

      return updatedFields;
    });

    setSelectedFieldId(newField.id);
  };

  const updateField = (fieldId: string, updates: FieldUpdates) => {
    setFields((previousFields) => {
      const updatedFields = previousFields.map((field) => {
        const isTargetField = field.id === fieldId;

        if (!isTargetField) {
          return field;
        }

        const updatedField = {
          ...field,
          ...updates,
        } as Field;

        return updatedField;
      });

      return updatedFields;
    });
  };

  const deleteField = (fieldId: string) => {
    setFields((previousFields) => {
      const updatedFields = previousFields.filter((field) => field.id !== fieldId);

      return updatedFields;
    });

    const isSelectedField = selectedFieldId === fieldId;

    if (isSelectedField) {
      setSelectedFieldId(null);
    }
  };

  return {
    fields,

    selectedFieldId,
    selectedField,

    addField,
    deleteField,
    updateField,

    setSelectedFieldId,
  };
};
