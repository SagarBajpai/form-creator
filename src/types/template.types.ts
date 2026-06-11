import type { Field } from "./field.types";
import type { FieldCondition } from "./condition.types";

export interface FormTemplate {
  id: string;
  title: string;

  fields: Field[];

  conditions: Record<string, FieldCondition[]>;

  createdAt: string;
  updatedAt: string;
}
