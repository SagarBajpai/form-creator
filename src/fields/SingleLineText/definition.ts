import { nanoid } from "nanoid";
import type { SingleLineTextField } from "../../types/field.types";
import { SingleLineTextRenderer } from "./Renderer";

const singleLineTextDefinition = {
  type: "single_line_text" as const,

  createDefaultField(): SingleLineTextField {
    return {
      id: nanoid(),
      type: "single_line_text",
      label: "Untitled Text Field",
      order: 0,
      placeholder: "",
    };
  },
  Renderer: SingleLineTextRenderer,
};

export default singleLineTextDefinition;
