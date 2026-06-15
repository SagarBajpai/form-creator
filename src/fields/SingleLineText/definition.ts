import { nanoid } from "nanoid";
import type { FieldDefinition, SingleLineTextField } from "../../types/field.types";
import { SingleLineTextRenderer } from "./Renderer";
import { SingleLineTextSettings } from "./Settings";

const singleLineTextDefinition: FieldDefinition<SingleLineTextField> = {
  type: "single_line_text" as const,

  createDefaultField(): SingleLineTextField {
    return {
      id: nanoid(),
      key: "",
      type: "single_line_text",

      label: "Untitled Text Field",

      order: 0,

      placeholder: "",

      required: false,

      minLength: undefined,
      maxLength: undefined,

      hidden: false,
    };
  },
  Renderer: SingleLineTextRenderer,
  Settings: SingleLineTextSettings,
};

export default singleLineTextDefinition;
