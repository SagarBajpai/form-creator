import { useNavigate, useParams } from "react-router-dom";
import { storage } from "../../storage/localStorage";

export const ResponseDetailsPage = () => {
  const navigate = useNavigate();

  const { templateId, responseId } = useParams();

  const template = templateId ? storage.getTemplateById(templateId) : undefined;

  const response = templateId
    ? storage
        .getResponsesByTemplateId(templateId)
        .find((response) => response.id === responseId)
    : undefined;

  if (!template || !response) {
    return <div>Response not found</div>;
  }

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{template.title}</h1>

          <p className="text-sm text-slate-500">
            Submitted on {new Date(response.submittedAt).toLocaleString()}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(`/templates/${template.id}/responses`)}
          className="rounded-lg border px-4 py-2"
        >
          Back
        </button>
      </div>

      <div className="space-y-4">
        {template.fields.map((field) => {
          const value = response.values[field.id];

          if (value === undefined || value === null) {
            return null;
          }

          return (
            <div key={field.id} className="rounded-xl border bg-white p-4">
              <div className="mb-1 text-sm font-medium">{field.label}</div>

              <div className="text-slate-600">
                {Array.isArray(value) ? JSON.stringify(value) : String(value)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
