import { nanoid } from "nanoid";
import type { Field } from "../../types/field.types";
import type {
  ConditionEffect,
  ConditionOperator,
  FieldCondition,
} from "../../types/condition.types";

interface ConditionsSectionProps {
  field: Field;
  fields: Field[];
  onUpdateField: (fieldId: string, updates: Partial<Field>) => void;
}

const OPERATORS: ConditionOperator[] = ["equals", "not_equals", "contains"];

const EFFECTS: ConditionEffect[] = ["show", "hide", "required", "not_required"];

export const ConditionsSection = ({
  field,
  fields,
  onUpdateField,
}: ConditionsSectionProps) => {
  const conditions = field.conditions ?? [];

  const updateConditions = (conditions: FieldCondition[]) => {
    onUpdateField(field.id, {
      conditions,
    });
  };

  const handleAddCondition = () => {
    const targetField = fields.find((candidate) => candidate.id !== field.id);

    if (!targetField) {
      return;
    }

    const newCondition: FieldCondition = {
      id: nanoid(),
      targetFieldId: targetField.id,
      operator: "equals",
      value: "",
      effect: "show",
    };

    updateConditions([...conditions, newCondition]);
  };

  const handleUpdateCondition = (
    conditionId: string,
    updates: Partial<FieldCondition>,
  ) => {
    updateConditions(
      conditions.map((condition) =>
        condition.id === conditionId ? { ...condition, ...updates } : condition,
      ),
    );
  };

  const handleDeleteCondition = (conditionId: string) => {
    updateConditions(
      conditions.filter((condition) => condition.id !== conditionId),
    );
  };

  return (
    <div className="space-y-4 border-t pt-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Conditions
      </h3>

      {conditions.length === 0 && (
        <div className="rounded-lg border border-dashed p-4 text-sm text-slate-500">
          No conditions configured
        </div>
      )}

      {conditions.map((condition) => (
        <div key={condition.id} className="space-y-3 rounded-lg border p-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => handleDeleteCondition(condition.id)}
              className="text-sm text-red-500"
            >
              Delete
            </button>
          </div>

          <select
            value={condition.targetFieldId}
            onChange={(event) =>
              handleUpdateCondition(condition.id, {
                targetFieldId: event.target.value,
              })
            }
            className="w-full rounded-lg border px-3 py-2"
          >
            {fields
              .filter((candidate) => candidate.id !== field.id)
              .map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.label} • {candidate.key}
                </option>
              ))}
          </select>

          <select
            value={condition.operator}
            onChange={(event) =>
              handleUpdateCondition(condition.id, {
                operator: event.target.value as ConditionOperator,
              })
            }
            className="w-full rounded-lg border px-3 py-2"
          >
            {OPERATORS.map((operator) => (
              <option key={operator} value={operator}>
                {operator}
              </option>
            ))}
          </select>

          <input
            value={String(condition.value ?? "")}
            onChange={(event) =>
              handleUpdateCondition(condition.id, {
                value: event.target.value,
              })
            }
            placeholder="value"
            className="w-full rounded-lg border px-3 py-2"
          />

          <select
            value={condition.effect}
            onChange={(event) =>
              handleUpdateCondition(condition.id, {
                effect: event.target.value as ConditionEffect,
              })
            }
            className="w-full rounded-lg border px-3 py-2"
          >
            {EFFECTS.map((effect) => (
              <option key={effect} value={effect}>
                {effect}
              </option>
            ))}
          </select>
        </div>
      ))}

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
