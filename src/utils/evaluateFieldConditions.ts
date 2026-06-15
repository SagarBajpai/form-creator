import type { Field } from "../types/field.types";

export const evaluateFieldConditions = (field: Field, responses: Record<string, unknown>) => {
  let hidden = field.hidden ?? false;
  let required = field.required ?? false;

  for (const condition of field.conditions ?? []) {
    const sourceValue = responses[condition.id];

    const matches = sourceValue === condition.value;

    switch (condition.effect) {
      case "show":
        if (matches) hidden = false;
        break;

      case "hide":
        if (matches) hidden = true;
        break;

      case "required":
        if (matches) required = true;
        break;

      case "not_required":
        if (matches) required = false;
        break;
    }
  }

  return {
    hidden,
    required,
  };
};
