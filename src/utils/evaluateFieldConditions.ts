import type { Field } from "../types/field.types";
import type { FieldCondition, RuntimeFieldState } from "../types/condition.types";

const evaluateCondition = (condition: FieldCondition, fieldValue: unknown): boolean => {
  switch (condition.operator) {
    case "equals":
      return fieldValue === condition.value;

    case "not_equals":
      return fieldValue !== condition.value;

    case "contains":
      return (
        typeof fieldValue === "string" &&
        typeof condition.value === "string" &&
        fieldValue.includes(condition.value)
      );

    case "greater_than":
      return (
        typeof fieldValue === "number" &&
        typeof condition.value === "number" &&
        fieldValue > condition.value
      );

    case "less_than":
      return (
        typeof fieldValue === "number" &&
        typeof condition.value === "number" &&
        fieldValue < condition.value
      );

    case "before":
      return (
        typeof fieldValue === "string" &&
        typeof condition.value === "string" &&
        fieldValue < condition.value
      );

    case "after":
      return (
        typeof fieldValue === "string" &&
        typeof condition.value === "string" &&
        fieldValue > condition.value
      );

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
