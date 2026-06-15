import { nanoid } from "nanoid";

import { FileUploadRenderer } from "./Renderer";
import { FileUploadSettings } from "./Settings";
import type { FieldDefinition, FileUploadField } from "../../types/field.types";

export const fileUploadDefinition: FieldDefinition<FileUploadField> = {
  type: "file_upload" as const,

  createDefaultField(): FileUploadField {
    return {
      id: nanoid(),
      key: "",

      type: "file_upload",

      label: "Untitled Number Field",

      order: 0,

      description: "",

      required: false,

      hidden: false,

      maxFileSizeMb: 5,

      allowedFileTypes: [],

      maxFiles: 1,
    };
  },
  Renderer: FileUploadRenderer,
  Settings: FileUploadSettings,
};
