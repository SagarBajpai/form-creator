export type ConditionEffect = "show" | "hide" | "required" | "not_required";

export type TextOperator = "equals" | "not_equals" | "contains";

export type NumberOperator = "equals" | "greater_than" | "less_than" | "within_range";

export type DateOperator = "equals" | "before" | "after";

export type SingleSelectOperator = "equals" | "not_equals";

export type MultiSelectOperator = "contains_any" | "contains_all" | "contains_none";

export type ConditionOperator =
  | TextOperator
  | NumberOperator
  | DateOperator
  | SingleSelectOperator
  | MultiSelectOperator;

export interface FieldCondition {
  id: string;

  /**
   * Field whose value is evaluated
   */
  targetFieldId: string;

  operator: ConditionOperator;

  /**
   * Comparison value
   */
  value: string | number | string[];

  effect: ConditionEffect;
}

export interface RuntimeFieldState {
  visible: boolean;
  required: boolean;
}

export interface ConditionalSettings {
  /**
   * State when no condition matches
   */
  defaultVisible: boolean;

  /**
   * State when no condition matches
   */
  defaultRequired: boolean;

  conditions: FieldCondition[];
}
