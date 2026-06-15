import { nanoid } from "nanoid";

import { SingleSelectRenderer } from "./Renderer";
import { SingleSelectSettings } from "./Settings";
import type { FieldDefinition, SingleSelectField } from "../../types/field.types";

export const singleSelectDefinition: FieldDefinition<SingleSelectField> = {
  type: "single_select" as const,

  createDefaultField(): SingleSelectField {
    return {
      id: nanoid(),
      key: "",
      type: "single_select",
      label: "Untitled Single Select Field",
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
  Renderer: SingleSelectRenderer,
  Settings: SingleSelectSettings,
};
