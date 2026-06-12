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

        <BuilderCanvas fields={builder.fields} />

        <BuilderProperties />
      </div>
    </div>
  );
};

export default BuilderPage;
