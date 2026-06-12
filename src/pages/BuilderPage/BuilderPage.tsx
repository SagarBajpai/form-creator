import { BuilderCanvas } from "../../components/BuilderCanvas";
import { BuilderProperties } from "../../components/BuilderProperties";
import { BuilderSidebar } from "../../components/BuilderSidebar";

const BuilderPage = () => {
  return (
    <div className="h-screen">
      <div className="grid h-full grid-cols-[280px_1fr_320px]">
        <BuilderSidebar />

        <BuilderCanvas />

        <BuilderProperties />
      </div>
    </div>
  );
};

export default BuilderPage;
