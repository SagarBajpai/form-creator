import { FileText, ImageIcon } from "lucide-react";
import type {
  FieldRendererProps,
  FileUploadField,
} from "../../types/field.types";
import type { FileMetadata } from "../../types/response.types";
import { formatFileSize } from "../../utils/common";

export const FileUploadRenderer = ({
  field,
  value,
  onChange,
  error,
}: FieldRendererProps<FileUploadField>) => {
  const uploadedFiles = Array.isArray(value) ? (value as FileMetadata[]) : [];

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {field.description && (
        <p className="text-sm text-slate-500">{field.description}</p>
      )}

      <label
        htmlFor={field.id}
        className="inline-flex cursor-pointer items-center bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        Choose File
      </label>

      <input
        id={field.id}
        type="file"
        multiple={(field.maxFiles ?? 1) > 1}
        accept={field.allowedFileTypes.join(",")}
        className="hidden"
        onChange={(event) => {
          const files = Array.from(event.target.files ?? []);

          const metadata = files.map((file) => ({
            name: file.name,
            size: file.size,
            type: file.type,
          }));

          const nextFiles = [...uploadedFiles, ...metadata].slice(
            0,
            field.maxFiles ?? Infinity,
          );

          onChange(nextFiles);
        }}
      />

      <div className="space-y-1 text-xs text-slate-500">
        <p>Max files: {field.maxFiles ?? 1}</p>

        <p>Max size: {field.maxFileSizeMb} MB</p>

        {field.allowedFileTypes.length > 0 && (
          <p>Allowed: {field.allowedFileTypes.join(", ")}</p>
        )}
      </div>

      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          {uploadedFiles.map((file) => (
            <div
              key={file.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
            >
              <div className="flex items-center gap-3">
                {file.type.startsWith("image/") ? (
                  <ImageIcon className="h-4 w-4 text-slate-500" />
                ) : (
                  <FileText className="h-4 w-4 text-slate-500" />
                )}

                <div>
                  <div className="text-sm font-medium">{file.name}</div>

                  <div className="text-xs text-slate-500">
                    {formatFileSize(file.size)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onChange(uploadedFiles.filter((f) => f.name !== file.name));
                }}
                className="cursor-pointer text-xs text-red-500 underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
