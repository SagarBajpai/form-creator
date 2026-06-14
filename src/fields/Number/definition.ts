import { nanoid } from "nanoid";

import { NumberRenderer } from "./Renderer";
import { NumberSettings } from "./Settings";

import type { NumberField } from "../../types/field.types";

export const numberDefinition = {
  type: "number" as const,

  createDefaultField(): NumberField {
    return {
      id: nanoid(),
      key: "",

      type: "number",

      label: "Untitled Number Field",

      order: 0,

      min: undefined,
      max: undefined,

      decimalPlaces: 0,

      prefix: "",

      suffix: "",

      defaultValue: undefined,
    };
  },
  Renderer: NumberRenderer,
  Settings: NumberSettings,
};
