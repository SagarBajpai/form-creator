import type { Field } from "../types/field.types";
import type {
  FieldCondition,
  RuntimeFieldState,
} from "../types/condition.types";

const normalizeValue = (value: unknown): string => {
  return String(value ?? "")
    .trim()
    .toLowerCase();
};

const evaluateCondition = (
  condition: FieldCondition,
  fieldValue: unknown,
): boolean => {
  switch (condition.operator) {
    case "equals":
      return normalizeValue(fieldValue) === normalizeValue(condition.value);

    case "not_equals":
      return normalizeValue(fieldValue) !== normalizeValue(condition.value);

    case "contains":
      return normalizeValue(fieldValue)
        .toLowerCase()
        .includes(normalizeValue(condition.value).toLowerCase());

    case "greater_than":
      return Number(fieldValue) > Number(condition.value);

    case "less_than":
      return Number(fieldValue) < Number(condition.value);

    case "before":
      return normalizeValue(fieldValue) < normalizeValue(condition.value);

    case "after":
      return normalizeValue(fieldValue) > normalizeValue(condition.value);

    case "contains_any":
      return (
        Array.isArray(fieldValue) &&
        Array.isArray(condition.value) &&
        condition.value.some((value) => fieldValue.includes(value))
      );

    case "contains_all":
      return (
        Array.isArray(fieldValue) &&
        Array.isArray(condition.value) &&
        condition.value.every((value) => fieldValue.includes(value))
      );

    case "contains_none":
      return (
        Array.isArray(fieldValue) &&
        Array.isArray(condition.value) &&
        condition.value.every((value) => !fieldValue.includes(value))
      );

    case "within_range":
      return true;

    default:
      return false;
  }
};

export const evaluateFieldState = (
  field: Field,
  responses: Record<string, unknown>,
): RuntimeFieldState => {
  const state: RuntimeFieldState = {
    visible: !(field.hidden ?? false),
    required: field.required ?? false,
  };

  const conditions = field.conditions ?? [];

  for (const condition of conditions) {
    const targetValue = responses[condition.targetFieldId];

    const matches = evaluateCondition(condition, targetValue);

    if (!matches) {
      continue;
    }

    switch (condition.effect) {
      case "show":
        state.visible = true;
        break;

      case "hide":
        state.visible = false;
        break;

      case "required":
        state.required = true;
        break;

      case "not_required":
        state.required = false;
        break;
    }
  }

  return state;
};
