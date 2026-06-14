import { nanoid } from "nanoid";

import type { Field, FieldUpdates } from "../../types/field.types";
import type { FieldCondition } from "../../types/condition.types";

interface ConditionsSectionProps {
  field: Field;
  fields: Field[];

  onUpdateField: (fieldId: string, updates: FieldUpdates) => void;
}

export const ConditionsSection = ({ field, fields, onUpdateField }: ConditionsSectionProps) => {
  const conditions = field.conditions ?? [];

  const handleAddCondition = () => {
    const newCondition: FieldCondition = {
      id: nanoid(),
      targetFieldId: "",
      operator: "equals",
      value: "",
      effect: "show",
    };

    const updatedConditions = [...conditions, newCondition];

    onUpdateField(field.id, {
      conditions: updatedConditions,
    });
  };

  const handleDeleteCondition = (conditionId: string) => {
    const updatedConditions = conditions.filter((condition) => condition.id !== conditionId);

    onUpdateField(field.id, {
      conditions: updatedConditions,
    });
  };

  return (
    <div className="space-y-4 border-t pt-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Conditions</h3>

      {conditions.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 p-4">
          <p className="text-sm text-slate-500">No conditions configured</p>
        </div>
      ) : (
        <div className="space-y-3">
          {conditions.map((condition) => (
            <div
              key={condition.id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <span className="text-sm">Condition</span>

              <button
                type="button"
                onClick={() => handleDeleteCondition(condition.id)}
                className="text-sm text-red-500"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={handleAddCondition}
        className="rounded-lg border px-3 py-2 text-sm"
      >
        + Add Condition
      </button>
    </div>
  );
};
