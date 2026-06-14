import { nanoid } from "nanoid";
import type { MultiLineTextField } from "../../types/field.types";
import { MultiLineTextRenderer } from "./Renderer";
import { MultiLineTextSettings } from "./settings";

export const multiLineTextDefinition = {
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
