import { useNavigate, useParams } from "react-router-dom";
import { storage } from "../../storage/localStorage";
import { getFieldDefinition } from "../../registry/fieldRegistry";
import { useState } from "react";

export const FillPage = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const [responses, setResponses] = useState<Record<string, unknown>>({});

  const updateResponse = (fieldId: string, value: unknown) => {
    setResponses((previous) => ({
      ...previous,
      [fieldId]: value,
    }));
  };

  const template = templateId ? storage.getTemplateById(templateId) : undefined;

  if (!template) {
    return <div>Template not found</div>;
  }

  return (
    <div className="h-screen">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <div className="flex end-0 ml-auto">
          <button
            type="button"
            onClick={() => {
              navigate(`/templates/${template.id}/builder`);
            }}
            className="border border-slate-500 hover:bg-gray-100 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-100"
          >
            Back to Builder
          </button>
        </div>
      </header>
      <div className="mx-auto max-w-3xl p-6">
        <pre>{JSON.stringify(responses, null, 2)}</pre>
        <div className="space-y-4">
          {template.fields.map((field) => {
            const definition = getFieldDefinition(field.type);
            const Renderer = definition.Renderer;
            return (
              <div key={field.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <Renderer
                  field={field}
                  mode="preview"
                  value={responses[field.id]}
                  onChange={(value) => updateResponse(field.id, value)}
                />
              </div>
            );
          })}
        </div>

        <button type="button" className="mt-6 rounded-lg bg-black px-4 py-2 text-white">
          Submit
        </button>
      </div>
    </div>
  );
};
