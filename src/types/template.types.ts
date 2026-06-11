import type { Field } from "./field.types";

export interface FormTemplate {
  id: string;
  title: string;

  fields: Field[];

  createdAt: string;
  updatedAt: string;
}
