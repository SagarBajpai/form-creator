import type { CalculationField } from "../types/field.types";

export const calculateFieldValue = (
  field: CalculationField,
  responses: Record<string, unknown>,
): number => {
  const values = field.sourceFieldIds
    .map((fieldId) => Number(responses[fieldId]))
    .filter((value) => !Number.isNaN(value));

  if (values.length === 0) {
    return 0;
  }

  let result = 0;

  switch (field.aggregationType) {
    case "sum":
      result = values.reduce((sum, value) => sum + value, 0);
      break;

    case "average":
      result = values.reduce((sum, value) => sum + value, 0) / values.length;
      break;

    case "minimum":
      result = Math.min(...values);
      break;

    case "maximum":
      result = Math.max(...values);
      break;
  }

  return Number(result.toFixed(field.decimalPlaces ?? 0));
};
