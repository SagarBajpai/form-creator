export interface FileMetadata {
  name: string;
  size: number;
  type: string;
}

export type FieldValue = string | number | string[] | FileMetadata[] | null;

export interface FormResponse {
  id: string;

  templateId: string;

  values: Record<string, FieldValue>;

  submittedAt: string;
}
