import { BuilderCanvas } from "../../components/BuilderCanvas";
import { BuilderProperties } from "../../components/BuilderProperties";
import { BuilderSidebar } from "../../components/BuilderSidebar";
import { useBuilder } from "../../hooks/useBuilder";

const BuilderPage = () => {
  const builder = useBuilder();

  return (
    <div className="h-screen">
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
        />
      </div>
    </div>
  );
};

export default BuilderPage;
