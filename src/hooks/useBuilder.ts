import { useMemo, useState } from "react";

import { getFieldDefinition } from "../registry/fieldRegistry";
import type { Field, FieldType, FieldUpdates } from "../types/field.types";
import { generateFieldKey } from "../utils/generateFieldKey";
import { arrayMove } from "@dnd-kit/sortable";

export const useBuilder = (initialFields?: Field[]) => {
  const [fields, setFields] = useState<Field[]>(() => initialFields ?? []);

  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const selectedField = useMemo(() => {
    const matchingField =
      fields.find((field) => field.id === selectedFieldId) ?? null;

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
      const updatedFields = previousFields.filter(
        (field) => field.id !== fieldId,
      );

      return updatedFields;
    });

    const isSelectedField = selectedFieldId === fieldId;

    if (isSelectedField) {
      setSelectedFieldId(null);
    }
  };

  const reorderFields = (activeId: string, overId: string) => {
    setFields((previous) => {
      const oldIndex = previous.findIndex((field) => field.id === activeId);

      const newIndex = previous.findIndex((field) => field.id === overId);

      if (oldIndex === -1 || newIndex === -1) {
        return previous;
      }

      return arrayMove(previous, oldIndex, newIndex);
    });
  };

  return {
    fields,

    selectedFieldId,
    selectedField,

    addField,
    deleteField,
    updateField,

    reorderFields,

    setSelectedFieldId,
  };
};

export type IUseBuilder = ReturnType<typeof useBuilder>;
