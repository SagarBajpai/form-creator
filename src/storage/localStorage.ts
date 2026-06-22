import type { FormResponse } from "../types/response.types";
import type { FormTemplate } from "../types/template.types";

const STORAGE_KEYS = {
  templates: "keychain_templates",
  responses: "keychain_responses",
} as const;

const parseJSON = <T>(value: string | null): T | null => {
  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

export const storage = {
  getTemplates(): FormTemplate[] {
    return (
      parseJSON<FormTemplate[]>(localStorage.getItem(STORAGE_KEYS.templates)) ??
      []
    );
  },

  saveTemplates(templates: FormTemplate[]): void {
    localStorage.setItem(STORAGE_KEYS.templates, JSON.stringify(templates));
  },

  getTemplateById(templateId: string): FormTemplate | undefined {
    const templates = this.getTemplates();

    return templates.find((template) => template.id === templateId);
  },

  saveTemplate(template: FormTemplate): void {
    const templates = this.getTemplates();

    const existingTemplateIndex = templates.findIndex(
      (currentTemplate) => currentTemplate.id === template.id,
    );

    if (existingTemplateIndex === -1) {
      templates.push(template);
    } else {
      templates[existingTemplateIndex] = template;
    }

    this.saveTemplates(templates);
  },

  deleteTemplate(templateId: string): void {
    const templates = this.getTemplates();

    const filteredTemplates = templates.filter(
      (template) => template.id !== templateId,
    );

    this.saveTemplates(filteredTemplates);
  },

  getResponses(): FormResponse[] {
    return (
      parseJSON<FormResponse[]>(localStorage.getItem(STORAGE_KEYS.responses)) ??
      []
    );
  },

  saveResponses(responses: FormResponse[]): void {
    localStorage.setItem(STORAGE_KEYS.responses, JSON.stringify(responses));
  },

  getResponsesByTemplateId(templateId: string): FormResponse[] {
    const responses = this.getResponses();

    return responses.filter((response) => response.templateId === templateId);
  },

  saveResponse(response: FormResponse): void {
    const responses = this.getResponses();

    responses.push(response);

    this.saveResponses(responses);
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEYS.templates);

    localStorage.removeItem(STORAGE_KEYS.responses);
  },

  deleteResponse(responseId: string) {
    const responses = this.getResponses();

    const updatedResponses = responses.filter(
      (response) => response.id !== responseId,
    );

    localStorage.setItem(
      STORAGE_KEYS.responses,
      JSON.stringify(updatedResponses),
    );
  },

  deleteResponsesByTemplateId(templateId: string) {
    const responses = this.getResponses();

    const filteredResponses = responses.filter(
      (response) => response.templateId !== templateId,
    );

    localStorage.setItem(
      STORAGE_KEYS.responses,
      JSON.stringify(filteredResponses),
    );
  },
};
