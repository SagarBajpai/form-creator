import { nanoid } from "nanoid";
import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { SingleSelectField } from "../../types/field.types";
import { ConditionsSection } from "../../components/ConditionsSection/ConditionsSection";
import { Trash2 } from "lucide-react";

type SingleSelectSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: SingleSelectField;
};

export const SingleSelectSettings = ({
  field,
  fields,
  onUpdateField,
}: SingleSelectSettingsProps) => {
  const handleAddOption = () => {
    const nextOptionNumber = field.options.length + 1;

    const newOption = {
      id: nanoid(),
      label: `Option ${nextOptionNumber}`,
      value: `option_${nextOptionNumber}`,
      order: nextOptionNumber,
    };

    onUpdateField(field.id, {
      options: [...field.options, newOption],
    });
  };

  const handleDeleteOption = (optionId: string) => {
    const updatedOptions = field.options.filter(
      (option) => option.id !== optionId,
    );

    onUpdateField(field.id, {
      options: updatedOptions,
    });
  };

  const handleUpdateOption = (optionId: string, label: string) => {
    const updatedOptions = field.options.map((option) => {
      if (option.id !== optionId) {
        return option;
      }

      return {
        ...option,
        label,
        value: label.trim().toLowerCase().replaceAll(" ", "_"),
      };
    });

    onUpdateField(field.id, {
      options: updatedOptions,
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Label
        </label>
        <input
          value={field.label}
          onChange={(event) => {
            onUpdateField(field.id, {
              label: event.target.value,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div className="border-t pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Single Select Options
        </h3>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Description
        </label>

        <textarea
          value={field.description ?? ""}
          onChange={(event) => {
            onUpdateField(field.id, {
              description: event.target.value,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={field.required ?? false}
            onChange={(event) => {
              onUpdateField(field.id, {
                required: event.target.checked,
              });
            }}
          />
          Required
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={field.hidden ?? false}
            onChange={(event) => {
              onUpdateField(field.id, {
                hidden: event.target.checked,
              });
            }}
          />
          Hidden by default
        </label>
      </div>

      <div className="border-t pt-4">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Display Type
        </label>

        <select
          value={field.displayType ?? "dropdown"}
          onChange={(event) => {
            onUpdateField(field.id, {
              displayType: event.target
                .value as SingleSelectField["displayType"],
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="dropdown">Dropdown</option>
          <option value="radio">Radio</option>
          <option value="tiles">Tiles</option>
        </select>
      </div>

      <div className="">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Options
        </h3>
      </div>

      <div className="space-y-2">
        {field.options.map((option) => (
          <div key={option.id} className="flex items-center gap-2">
            <input
              value={option.label}
              onChange={(event) => {
                handleUpdateOption(option.id, event.target.value);
              }}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {field.options.length > 1 && (
              <button
                type="button"
                onClick={() => handleDeleteOption(option.id)}
              >
                <Trash2 className="h-4 w-4 text-slate-500 transition hover:text-slate-700" />
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={handleAddOption}
          className="rounded-lg border px-3 py-2 text-sm"
        >
          + Add Option
        </button>
      </div>

      <ConditionsSection
        field={field}
        fields={fields}
        onUpdateField={onUpdateField}
      />
    </div>
  );
};
