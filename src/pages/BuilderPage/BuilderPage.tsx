import { useParams } from "react-router-dom";

import { BuilderCanvas } from "../../components/BuilderCanvas";
import { BuilderProperties } from "../../components/BuilderProperties";
import { BuilderSidebar } from "../../components/BuilderSidebar";

import { useBuilder } from "../../hooks/useBuilder";
import { useTemplates } from "../../hooks/useTemplates";
import { useTemplatePersistence } from "../../hooks/useTemplatePersistence";

const BuilderPage = () => {
  const { templateId } = useParams();
  const { getTemplateById } = useTemplates();
  const template = getTemplateById(templateId ?? "");
  const initialFields = template?.fields ?? [];
  const builder = useBuilder(initialFields);
  const { saveFields } = useTemplatePersistence(templateId ?? "");

  return (
    <div className="h-screen">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <div>
          <h1 className="text-xl font-semibold">Form Builder</h1>
          <p className="text-sm text-slate-500">{template?.title ?? "Untitled Form"}</p>
        </div>
        <button
          type="button"
          onClick={() => saveFields(builder.fields)}
          className="rounded-lg bg-slate-900 px-4 py-2 text-white transition-colors hover:bg-slate-800"
        >
          Save
        </button>
      </header>
      <div className="grid h-[calc(100vh-73px)] grid-cols-[260px_1fr_340px] gap-6 p-6">
        <BuilderSidebar onAddField={builder.addField} />
        <BuilderCanvas
          fields={builder.fields}
          selectedFieldId={builder.selectedFieldId}
          onSelectField={builder.setSelectedFieldId}
        />
        <BuilderProperties
          field={builder.selectedField}
          fields={builder.fields}
          onUpdateField={builder.updateField}
          onDeleteField={builder.deleteField}
        />
      </div>
    </div>
  );
};

export default BuilderPage;
