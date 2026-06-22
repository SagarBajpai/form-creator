import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import type { FormTemplate } from "../../types/template.types";
import { useTemplates } from "../../hooks/useTemplates";
import { storage } from "../../storage/localStorage";

const TemplatesPage = () => {
  const navigate = useNavigate();

  const { templates, createTemplate, deleteTemplate } = useTemplates();

  const handleCreateTemplate = () => {
    const templateId = nanoid();

    const template: FormTemplate = {
      id: templateId,
      title: "Untitled Form",
      fields: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    createTemplate(template);

    navigate(`/templates/${templateId}/builder`);
  };

  const handleDelete = (template: FormTemplate) => {
    const confirmed = window.confirm(
      "Delete this template and all associated responses?",
    );

    if (!confirmed) {
      return;
    }

    deleteTemplate(template.id);
  };

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Templates</h1>

        <button
          type="button"
          onClick={handleCreateTemplate}
          className="rounded-md bg-black px-4 py-2 text-white"
        >
          New Template
        </button>
      </div>

      {templates.length === 0 ? (
        <div className="rounded-lg border border-dashed p-12 text-center">
          No templates created yet
        </div>
      ) : (
        <div className="space-y-4">
          {templates.map((template) => {
            const responseCount = storage.getResponsesByTemplateId(
              template.id,
            ).length;

            return (
              <div key={template.id} className="rounded-lg border p-4">
                <h2 className="text-lg font-semibold">{template.title}</h2>

                <p className="text-slate-500">
                  {template.fields.length} fields
                </p>

                <p className="text-slate-500">{responseCount} responses</p>

                <p className="mt-1 text-sm text-gray-500">
                  Updated: {new Date(template.updatedAt).toLocaleString()}
                </p>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/templates/${template.id}/builder`)
                    }
                    className="rounded border px-3 py-1 cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/templates/${template.id}/responses`, {
                        state: {
                          from: "/",
                        },
                      })
                    }
                    className="rounded border px-4 py-2 cursor-pointer"
                  >
                    Responses
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(template)}
                    className="rounded border px-3 py-1 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TemplatesPage;
