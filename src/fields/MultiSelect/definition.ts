import { nanoid } from "nanoid";

import { MultiSelectRenderer } from "./Renderer";
import { MultiSelectSettings } from "./Settings";
import type { FieldDefinition, MultiSelectField } from "../../types/field.types";

export const multiSelectDefinition: FieldDefinition<MultiSelectField> = {
  type: "multi_select" as const,

  createDefaultField(): MultiSelectField {
    return {
      id: nanoid(),
      key: "",
      type: "multi_select",
      label: "Untitled Multi Select Field",
      order: 0,
      defaultValue: undefined,
      options: [
        {
          id: nanoid(),
          label: "Option 1",
          value: "option-1",
          order: 0,
        },
        {
          id: nanoid(),
          label: "Option 2",
          value: "option-2",
          order: 2,
        },
      ],
    };
  },
  Renderer: MultiSelectRenderer,
  Settings: MultiSelectSettings,
};
