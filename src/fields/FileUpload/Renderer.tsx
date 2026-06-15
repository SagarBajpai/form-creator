import type { FileUploadField } from "../../types/field.types";

export interface FileUploadRendererProps {
  field: FileUploadField;
}

export const FileUploadRenderer = ({ field }: FileUploadRendererProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && <p className="text-sm text-slate-500">{field.description}</p>}

      <input
        type="file"
        multiple={field.maxFiles > 1}
        accept={(field.allowedFileTypes ?? []).join(",")}
        className="block w-full"
      />

      <div className="text-xs text-slate-500">
        Max files: {field.maxFiles}
        {field.maxFileSizeMb && ` • Max size: ${field.maxFileSizeMb} MB`}
      </div>
    </div>
  );
};
