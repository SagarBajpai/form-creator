import type { FieldSettingsProps } from "../../types/fieldSettings.types";
import type { CalculationField, NumberField } from "../../types/field.types";

type CalculationSettingsProps = Omit<FieldSettingsProps, "field"> & {
  field: CalculationField;
};

export const CalculationSettings = ({
  field,
  fields,
  onUpdateField,
}: CalculationSettingsProps) => {
  const numberFields = fields.filter(
    (candidate): candidate is NumberField => candidate.type === "number",
  );

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Label
        </label>

        <input
          value={field.label}
          readOnly
          onChange={(event) =>
            onUpdateField(field.id, {
              label: event.target.value,
            })
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Aggregation Type
        </label>

        <select
          value={field.aggregationType}
          onChange={(event) =>
            onUpdateField(field.id, {
              aggregationType: event.target
                .value as CalculationField["aggregationType"],
            })
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="sum">Sum</option>
          <option value="average">Average</option>
          <option value="minimum">Minimum</option>
          <option value="maximum">Maximum</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Decimal Places (0-4)
        </label>

        <input
          type="number"
          min={0}
          max={4}
          value={field.decimalPlaces ?? ""}
          onChange={(event) => {
            const value = event.target.value;
            const numValue = +value;

            if (numValue < 0 || numValue > 4) {
              return;
            }

            onUpdateField(field.id, {
              decimalPlaces: value === "" ? undefined : numValue,
            });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Source Fields
        </label>

        <div className="space-y-2">
          {numberFields.map((numberField) => (
            <label
              key={numberField.id}
              className="flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <input
                type="checkbox"
                checked={field.sourceFieldIds.includes(numberField.id)}
                onChange={(event) => {
                  const nextIds = event.target.checked
                    ? [...field.sourceFieldIds, numberField.id]
                    : field.sourceFieldIds.filter(
                        (id) => id !== numberField.id,
                      );

                  onUpdateField(field.id, {
                    sourceFieldIds: nextIds,
                  });
                }}
              />

              {numberField.label}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
