import { useParams, useNavigate } from "react-router-dom";
import { BuilderCanvas } from "../../components/BuilderCanvas";
import { BuilderProperties } from "../../components/BuilderProperties";
import { BuilderSidebar } from "../../components/BuilderSidebar";
import { useBuilder } from "../../hooks/useBuilder";
import { useTemplates } from "../../hooks/useTemplates";
import { useTemplatePersistence } from "../../hooks/useTemplatePersistence";
import { useToast } from "../../hooks/useToast";
import { Toast } from "../../components/Toast";

const BuilderPage = () => {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const { getTemplateById } = useTemplates();
  const template = getTemplateById(templateId ?? "");
  const initialFields = template?.fields ?? [];
  const builder = useBuilder(initialFields);
  const { saveFields } = useTemplatePersistence(templateId ?? "");
  const { toastMessage, showToast } = useToast();

  const handleSave = () => {
    saveFields(builder.fields);
    showToast({
      message: "Template saved successfully",
    });
  };

  const handlePreview = () => {
    saveFields(builder.fields);

    navigate(`/templates/${template.id}/preview`);
  };

  return (
    <div className="h-screen">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <div>
          <h1 className="text-xl font-semibold">Form Builder</h1>
          <p className="text-sm text-slate-500">
            {template?.title ?? "Untitled Form"}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate(`/`)}
            className="rounded-lg border px-4 py-2 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              navigate(`/templates/${template.id}/responses`, {
                state: {
                  from: `/templates/${template.id}/builder`,
                },
              });
            }}
            className="rounded-lg border px-4 py-2 cursor-pointer"
          >
            Responses
          </button>
          <button
            type="button"
            onClick={handlePreview}
            className="border border-slate-500 hover:bg-gray-100 rounded-lg px-4 py-2 cursor-pointer hover:bg-gray-100"
          >
            Preview
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-slate-900 px-4 py-2 text-white transition-colors hover:bg-slate-800 cursor-pointer w-18"
          >
            Save
          </button>
        </div>
      </header>
      <div className="grid h-[calc(100vh-73px)] grid-cols-[260px_1fr_340px] gap-6 p-6">
        <BuilderSidebar onAddField={builder.addField} />
        <BuilderCanvas
          builder={builder}
          fields={builder.fields}
          selectedFieldId={builder.selectedFieldId}
          onSelectField={builder.setSelectedFieldId}
          onDeleteField={builder.deleteField}
        />
        <BuilderProperties
          field={builder.selectedField}
          fields={builder.fields}
          onUpdateField={builder.updateField}
          onDeleteField={builder.deleteField}
        />
      </div>
      {toastMessage && <Toast message={toastMessage} variant="success" />}
    </div>
  );
};

export default BuilderPage;
