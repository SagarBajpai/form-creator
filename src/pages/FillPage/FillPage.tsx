import { useNavigate, useParams } from "react-router-dom";
import { storage } from "../../storage/localStorage";
import { getFieldDefinition } from "../../registry/fieldRegistry";
import { useState } from "react";
import { evaluateFieldState } from "../../utils/evaluateFieldConditions";
import { validateField } from "../../utils/validateField";
import { calculateFieldValue } from "../../utils/calculateFieldValue";

export const FillPage = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const [responses, setResponses] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateResponse = (fieldId: string, value: unknown) => {
    setResponses((previous) => ({
      ...previous,
      [fieldId]: value,
    }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    template.fields.forEach((field) => {
      const error = validateField(field, responses[field.id]);
      if (error) {
        nextErrors[field.id] = error;
      }
    });

    return nextErrors;
  };

  const handleSubmit = () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    alert("Form submitted successfully");
    console.log(responses);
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
        <div className="space-y-4">
          {template.fields.map((field) => {
            const definition = getFieldDefinition(field.type);
            const Renderer = definition.Renderer;
            const runtimeState = evaluateFieldState(field, responses);

            if (!runtimeState.visible) return null;

            let fieldValue = responses[field.id];
            if (field.type === "calculation") {
              fieldValue = calculateFieldValue(field, responses);
            }

            return (
              <div
                key={field.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <Renderer
                  field={{
                    ...field,
                    required: runtimeState.required,
                  }}
                  mode="preview"
                  value={fieldValue}
                  error={errors[field.id]}
                  onChange={(value) => updateResponse(field.id, value)}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="mt-6 rounded-lg bg-black px-4 py-2 text-white cursor-pointer"
        >
          Submit
        </button>
      </div>
    </div>
  );
};
