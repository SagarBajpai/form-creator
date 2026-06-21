import type { ComponentType } from "react";
import type { FieldCondition } from "./condition.types";

export type FieldUpdates = Partial<Field>;

/** All supported field type discriminators */
export type FieldType =
  | "single_line_text"
  | "multi_line_text"
  | "number"
  | "date"
  | "single_select"
  | "multi_select"
  | "file_upload"
  | "section_header"
  | "calculation";

/** Shared builder metadata for every field */
export interface BaseField {
  id: string;
  key: string;
  label: string;
  description?: string;
  order?: number;
  required?: boolean;
  conditions?: FieldCondition[];
  hidden?: boolean;
  placeholder?: string;
}

export interface SelectOption {
  id: string;
  label: string;
  value: string;
  order: number;
}

export interface SingleLineTextField extends BaseField {
  type: "single_line_text";

  placeholder?: string;
  minLength?: number;
  maxLength?: number;

  prefix?: string;
  suffix?: string;

  defaultValue?: string;

  required?: boolean;
}

export interface MultiLineTextField extends BaseField {
  type: "multi_line_text";

  placeholder?: string;
  minLength?: number;
  maxLength?: number;

  rows?: number;

  defaultValue?: string;
}

export interface NumberField extends BaseField {
  type: "number";

  min?: number;
  max?: number;

  decimalPlaces?: number;

  prefix?: string;
  suffix?: string;

  defaultValue?: number;
}

export interface DateField extends BaseField {
  type: "date";

  minDate?: string;
  maxDate?: string;

  /**
   * When enabled, automatically populates today's date
   * when a new form instance is opened.
   */
  prefillToday?: boolean;

  defaultValue?: string;
}

export interface SingleSelectField extends BaseField {
  type: "single_select";

  options: SelectOption[];

  /**
   * Assignment requirement:
   * radio | dropdown | tiles
   */
  displayType?: "radio" | "dropdown" | "tiles";

  defaultValue?: string;
}

export interface MultiSelectField extends BaseField {
  type: "multi_select";

  options: SelectOption[];

  minSelections?: number;
  maxSelections?: number;

  defaultValue?: string[];
}

export interface FileUploadField extends BaseField {
  type: "file_upload";

  /**
   * Examples:
   * [".pdf", ".jpg", ".png"]
   */
  allowedFileTypes: string[];

  maxFiles?: number;

  /**
   * Maximum file size in MB
   */
  maxFileSizeMb: number;
}

export interface SectionHeaderField extends BaseField {
  type: "section_header";
  subtitle?: string;
  size: "xs" | "small" | "medium" | "large" | "xl";
}

export interface CalculationField extends BaseField {
  type: "calculation";

  sourceFieldIds: string[];

  aggregationType: "sum" | "average" | "minimum" | "maximum";

  decimalPlaces?: number;
}

export interface FieldRendererProps<TField> {
  field: TField;
  mode: "builder" | "preview";
  value: unknown;
  onChange: (value: unknown) => void;
  error?: string;
}

export interface FieldDefinition<TField extends Field = Field> {
  type: FieldType;
  createDefaultField: () => TField;
  Renderer: ComponentType<FieldRendererProps<TField>>;
  Settings: ComponentType<{ field: Field }>;
}

/** Discriminated union of all field definitions */
export type Field =
  | SingleLineTextField
  | MultiLineTextField
  | NumberField
  | DateField
  | SingleSelectField
  | MultiSelectField
  | FileUploadField
  | SectionHeaderField
  | CalculationField;
