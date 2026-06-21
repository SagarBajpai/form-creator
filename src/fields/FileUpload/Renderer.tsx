import type {
  FieldRendererProps,
  FileUploadField,
} from "../../types/field.types";

export const FileUploadRenderer = ({
  field,
  onChange,
  error,
}: FieldRendererProps<FileUploadField>) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <input
        type="file"
        multiple={field.maxFiles! > 1}
        accept={field.allowedFileTypes.join(",")}
        onChange={(event) => {
          onChange(Array.from(event.target.files ?? []));
        }}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
