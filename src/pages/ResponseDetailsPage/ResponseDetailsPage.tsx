import { useNavigate, useParams } from "react-router-dom";
import { storage } from "../../storage/localStorage";
import type { FileMetadata } from "../../types/response.types";
import { formatFileSize } from "../../utils/common";
import { formatFieldValue } from "../../utils/formatFieldValue";

export const ResponseDetailsPage = () => {
  const navigate = useNavigate();

  const { templateId, responseId } = useParams();

  const template = templateId ? storage.getTemplateById(templateId) : undefined;

  const response = templateId
    ? storage
        .getResponsesByTemplateId(templateId)
        .find((response) => response.id === responseId)
    : undefined;

  const isFileMetadataArray = (value: unknown): value is FileMetadata[] => {
    return (
      Array.isArray(value) &&
      value.length > 0 &&
      typeof value[0] === "object" &&
      value[0] !== null &&
      "name" in value[0]
    );
  };

  if (!template || !response) {
    return <div>Response not found</div>;
  }

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-6 flex items-center justify-between no-print">
        <div className="flex flex-col">
          <h1 className="mb-2 text-3xl font-bold">{template.title}</h1>
          <p className="text-slate-500">
            Submitted on {new Date(response.submittedAt).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 ml-auto">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg bg-black px-4 py-2 text-white cursor-pointer"
          >
            Download PDF
          </button>

          <button
            type="button"
            onClick={() => navigate(`/templates/${template.id}/responses`)}
            className="rounded-lg border px-4 py-2"
          >
            Back
          </button>
        </div>
      </div>

      <div id="pdf-content">
        <div className="space-y-4">
          {template.fields.map((field) => {
            const value = response.values[field.id];

            if (value === undefined || value === null) {
              return null;
            }

            return (
              <div key={field.id} className="border-b pb-4">
                <div className="font-semibold">{field.label}</div>

                <div className="text-slate-600">
                  {isFileMetadataArray(value) ? (
                    <div className="space-y-2">
                      {value.map((file) => (
                        <div
                          key={file.name}
                          className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
                        >
                          <div>
                            <div className="font-medium">{file.name}</div>

                            <div className="text-sm text-slate-500">
                              {formatFileSize(file.size)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : Array.isArray(value) ? (
                    value.join(", ")
                  ) : (
                    formatFieldValue(field, value)
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
