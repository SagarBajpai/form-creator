import { useCallback, useState } from "react";

import { storage } from "../storage/localStorage";
import type { FormTemplate } from "../types/template.types";

export const useTemplates = () => {
  const [templates, setTemplates] = useState<FormTemplate[]>(() =>
    storage.getTemplates(),
  );

  const reloadTemplates = useCallback(() => {
    setTemplates(storage.getTemplates());
  }, []);

  const createTemplate = useCallback(
    (template: FormTemplate) => {
      storage.saveTemplate(template);

      reloadTemplates();
    },
    [reloadTemplates],
  );

  const updateTemplate = useCallback(
    (template: FormTemplate) => {
      storage.saveTemplate(template);

      reloadTemplates();
    },
    [reloadTemplates],
  );

  const deleteTemplate = useCallback(
    (templateId: string) => {
      storage.deleteTemplate(templateId);

      storage.deleteResponsesByTemplateId(templateId);

      reloadTemplates();
    },
    [reloadTemplates],
  );

  const getTemplateById = useCallback((templateId: string) => {
    return storage.getTemplateById(templateId);
  }, []);

  return {
    templates,

    createTemplate,
    updateTemplate,
    deleteTemplate,

    getTemplateById,

    reloadTemplates,
  };
};
