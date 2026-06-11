import type { Field } from './field.types';

export interface FormTemplate {
  id: string;
  name: string;
  description?: string;
  fields: Field[];
  createdAt: string;
  updatedAt: string;
}
