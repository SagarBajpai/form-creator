import { useNavigate, useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { storage } from "../../storage/localStorage";
import { useState } from "react";

export const ResponsesPage = () => {
  const navigate = useNavigate();
  const { templateId } = useParams();
  const location = useLocation();

  const backPath = location.state?.from ?? "/";

  const template = templateId ? storage.getTemplateById(templateId) : undefined;

  const [responses, setResponses] = useState(
    templateId ? storage.getResponsesByTemplateId(templateId) : [],
  );

  const handleDeleteResponse = (responseId: string) => {
    const confirmed = window.confirm("Delete this response?");
    if (!confirmed) return;

    storage.deleteResponse(responseId);

    setResponses((previous) =>
      previous.filter((response) => response.id !== responseId),
    );
  };

  if (!template) {
    return <div>Template not found</div>;
  }

  return (
    <div className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{template.title}</h1>

          <p className="text-sm text-slate-500">{responses.length} responses</p>
        </div>

        <button
          type="button"
          onClick={() => navigate(backPath)}
          className="rounded-lg border px-4 py-2 cursor-pointer"
        >
          Back
        </button>
      </div>

      {responses.length === 0 && (
        <div className="rounded-xl border border-dashed p-8 text-center text-slate-500">
          No responses yet
        </div>
      )}

      <div className="space-y-4">
        {responses.map((response) => (
          <div key={response.id} className="rounded-xl border bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">
                  Response #{response.id.slice(0, 8)}
                </div>

                <div className="text-sm text-slate-500">
                  {new Date(response.submittedAt).toLocaleString()}
                </div>
              </div>

              <div className="space-x-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/templates/${template.id}/responses/${response.id}`,
                    )
                  }
                  className="rounded-lg border px-3 py-2 text-sm cursor-pointer"
                >
                  View
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteResponse(response.id)}
                  className="rounded-lg border border-red-300 px-3 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
