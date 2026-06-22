import type {
  DateField,
  Field,
  FileUploadField,
  MultiLineTextField,
  MultiSelectField,
  NumberField,
  SingleLineTextField,
} from "../types/field.types";
import type { FileMetadata } from "../types/response.types";

export const validateField = (
  field: Field,
  value: unknown,
): string | undefined => {
  const isEmpty =
    value === undefined ||
    value === null ||
    value === "" ||
    (Array.isArray(value) && value.length === 0);

  if (field.required && isEmpty) {
    return "This field is required";
  }

  switch (field.type) {
    case "single_line_text":
      return validateSingleLineText(field, value);

    case "multi_line_text":
      return validateMultiLineText(field, value);

    case "number":
      return validateNumber(field, value);

    case "date":
      return validateDate(field, value);

    case "multi_select":
      return validateMultiSelect(field, value);

    case "file_upload":
      return validateFileUpload(field, value);

    default:
      return undefined;
  }
};

const validateSingleLineText = (field: SingleLineTextField, value: unknown) => {
  if (typeof value !== "string") {
    return;
  }

  if (field.minLength !== undefined && value.length < field.minLength) {
    return `Minimum ${field.minLength} characters required`;
  }

  if (field.maxLength !== undefined && value.length > field.maxLength) {
    return `Maximum ${field.maxLength} characters allowed`;
  }
};

const validateMultiLineText = (field: MultiLineTextField, value: unknown) => {
  if (typeof value !== "string") {
    return;
  }

  if (field.minLength !== undefined && value.length < field.minLength) {
    return `Minimum ${field.minLength} characters required`;
  }

  if (field.maxLength !== undefined && value.length > field.maxLength) {
    return `Maximum ${field.maxLength} characters allowed`;
  }
};

const validateNumber = (field: NumberField, value: unknown) => {
  if (typeof value !== "number") {
    return;
  }

  if (field.min !== undefined && value < field.min) {
    return `Minimum value is ${field.min}`;
  }

  if (field.max !== undefined && value > field.max) {
    return `Maximum value is ${field.max}`;
  }
};

const validateDate = (field: DateField, value: unknown) => {
  if (typeof value !== "string") {
    return;
  }

  if (field.minDate && value < field.minDate) {
    return `Date must be after ${field.minDate}`;
  }

  if (field.maxDate && value > field.maxDate) {
    return `Date must be before ${field.maxDate}`;
  }
};

const validateMultiSelect = (field: MultiSelectField, value: unknown) => {
  if (!Array.isArray(value)) {
    return;
  }

  if (field.minSelections !== undefined && value.length < field.minSelections) {
    return `Select at least ${field.minSelections} options`;
  }

  if (field.maxSelections !== undefined && value.length > field.maxSelections) {
    return `Select at most ${field.maxSelections} options`;
  }
};

const validateFileUpload = (field: FileUploadField, value: unknown) => {
  if (!Array.isArray(value)) {
    return;
  }

  const files = value as FileMetadata[];

  if (field.maxFiles && files.length > field.maxFiles) {
    return `Maximum ${field.maxFiles} files allowed`;
  }

  for (const file of files) {
    if (field.maxFileSizeMb && file.size > field.maxFileSizeMb * 1024 * 1024) {
      return `File size exceeds ${field.maxFileSizeMb} MB`;
    }

    if (field.allowedFileTypes.length > 0) {
      const isValidType = field.allowedFileTypes.some((extension) =>
        file.name.toLowerCase().endsWith(extension.toLowerCase()),
      );

      if (!isValidType) {
        return "Invalid file type";
      }
    }
  }
};
