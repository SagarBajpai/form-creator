import { useCallback } from "react";

import { useTemplates } from "./useTemplates";

import type { Field } from "../types/field.types";

export const useTemplatePersistence = (templateId: string) => {
  const { getTemplateById, updateTemplate } = useTemplates();

  const saveFields = useCallback(
    (fields: Field[]) => {
      const template = getTemplateById(templateId);

      if (!template) {
        return;
      }

      const updatedTemplate = {
        ...template,
        fields,
        updatedAt: new Date().toISOString(),
      };

      updateTemplate(updatedTemplate);
    },
    [getTemplateById, templateId, updateTemplate],
  );

  return {
    saveFields,
  };
};
