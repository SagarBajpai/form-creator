import type { LucideIcon } from "lucide-react";
import {
  Calendar,
  Calculator,
  FileText,
  Hash,
  Heading,
  List,
  ListChecks,
  Type,
  Upload,
} from "lucide-react";

import type { FieldType } from "../types/field.types";

export interface FieldMetadata {
  name: string;
  icon: LucideIcon;
}

export const FIELD_METADATA: Record<FieldType, FieldMetadata> = {
  single_line_text: {
    name: "Single Line Text",
    icon: Type,
  },

  multi_line_text: {
    name: "Textarea",
    icon: FileText,
  },

  number: {
    name: "Number",
    icon: Hash,
  },

  date: {
    name: "Date",
    icon: Calendar,
  },

  single_select: {
    name: "Single Select",
    icon: List,
  },

  multi_select: {
    name: "Multi Select",
    icon: ListChecks,
  },

  file_upload: {
    name: "File Upload",
    icon: Upload,
  },

  section_header: {
    name: "Section",
    icon: Heading,
  },

  calculation: {
    name: "Calculation",
    icon: Calculator,
  },
};
