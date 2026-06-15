import { useParams } from "react-router-dom";
import { storage } from "../../storage/localStorage";
import { getFieldDefinition } from "../../registry/fieldRegistry";

export const FillPage = () => {
  const { templateId } = useParams();

  const template = templateId ? storage.getTemplateById(templateId) : undefined;

  if (!template) {
    return <div>Template not found</div>;
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="space-y-4">
        {template.fields.map((field) => {
          const definition = getFieldDefinition(field.type);

          const Renderer = definition.Renderer;

          return (
            <div key={field.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <Renderer field={field} />
            </div>
          );
        })}
      </div>

      <button type="button" className="mt-6 rounded-lg bg-black px-4 py-2 text-white">
        Submit
      </button>
    </div>
  );
};
