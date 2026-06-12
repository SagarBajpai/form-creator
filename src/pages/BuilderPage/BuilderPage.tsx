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
      <button
        type="button"
        onClick={() => saveFields(builder.fields)}
        className="rounded border px-4 py-2"
      >
        Save
      </button>
      <div className="grid h-full grid-cols-[280px_1fr_320px]">
        <BuilderSidebar onAddField={builder.addField} />

        <BuilderCanvas
          fields={builder.fields}
          selectedFieldId={builder.selectedFieldId}
          onSelectField={builder.setSelectedFieldId}
        />

        <BuilderProperties
          field={builder.selectedField}
          onUpdateFieldLabel={builder.updateFieldLabel}
          onDeleteField={builder.deleteField}
        />
      </div>
    </div>
  );
};

export default BuilderPage;
