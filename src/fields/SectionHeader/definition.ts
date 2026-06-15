import { nanoid } from "nanoid";

import { SectionHeaderRenderer } from "./Renderer";
import { SectionHeaderSettings } from "./Settings";
import type { FieldDefinition, SectionHeaderField } from "../../types/field.types";

export const sectionHeaderDefinition: FieldDefinition<SectionHeaderField> = {
  type: "section_header" as const,

  createDefaultField(): SectionHeaderField {
    return {
      id: nanoid(),
      key: "",
      type: "section_header",
      label: "Untitled Header",
      subtitle: "Add a subtitle",
      size: "medium",
    };
  },
  Renderer: SectionHeaderRenderer,
  Settings: SectionHeaderSettings,
};
