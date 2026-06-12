import { useMemo, useState } from "react";
import type { Field } from "../types/field.types";

export const useBuilder = (initialFields: Field[] = []) => {
  const [fields, setFields] = useState<Field[]>(initialFields);

  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const selectedField = useMemo(
    () => fields.find((field) => field.id === selectedFieldId) ?? null,
    [fields, selectedFieldId],
  );

  return {
    fields,

    selectedFieldId,
    selectedField,

    setFields,
    setSelectedFieldId,
  };
};
