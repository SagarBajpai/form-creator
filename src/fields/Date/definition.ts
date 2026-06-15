import { nanoid } from "nanoid";

import { DateRenderer } from "./Renderer";
import { DateSettings } from "./Settings";
import type { DateField, FieldDefinition } from "../../types/field.types";

export const dateDefinition: FieldDefinition<DateField> = {
  type: "date" as const,

  createDefaultField(): DateField {
    return {
      id: nanoid(),
      key: "",
      type: "date",
      label: "Untitled Date Field",
      minDate: undefined,
      maxDate: undefined,
      prefillToday: false,
    };
  },
  Renderer: DateRenderer,
  Settings: DateSettings,
};
