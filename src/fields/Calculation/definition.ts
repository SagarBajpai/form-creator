import { nanoid } from "nanoid";
import { CalculationRenderer } from "./Renderer";
import { CalculationSettings } from "./Settings";
import type {
  FieldDefinition,
  CalculationField,
} from "../../types/field.types";

export const calculationDefinition: FieldDefinition<CalculationField> = {
  type: "calculation" as const,

  createDefaultField() {
    return {
      id: nanoid(),
      type: "calculation",
      key: `calculation_${Date.now()}`,
      label: "Calculation",
      sourceFieldIds: [],
      aggregationType: "sum",
      decimalPlaces: 0,
    };
  },

  Renderer: CalculationRenderer,
  Settings: CalculationSettings,
};
