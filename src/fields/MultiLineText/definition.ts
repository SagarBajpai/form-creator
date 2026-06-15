import { nanoid } from "nanoid";
import type { FieldDefinition, MultiLineTextField } from "../../types/field.types";
import { MultiLineTextRenderer } from "./Renderer";
import { MultiLineTextSettings } from "./Settings";

export const multiLineTextDefinition: FieldDefinition<MultiLineTextField> = {
  type: "multi_line_text" as const,

  createDefaultField(): MultiLineTextField {
    return {
      id: nanoid(),
      key: "",
      type: "multi_line_text",
      label: "Untitled Multi-Text Field",
      rows: 3,
      placeholder: "",
      required: false,
      minLength: undefined,
      maxLength: undefined,
      hidden: false,
    };
  },
  Renderer: MultiLineTextRenderer,
  Settings: MultiLineTextSettings,
};
