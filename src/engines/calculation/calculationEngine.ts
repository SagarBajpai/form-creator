export type AggregationType = "sum" | "average" | "minimum" | "maximum";

export const calculateValue = (aggregationType: AggregationType, values: number[]): number => {
  if (values.length === 0) {
    return 0;
  }

  switch (aggregationType) {
    case "sum":
      return values.reduce((total, value) => total + value, 0);

    case "average":
      return values.reduce((total, value) => total + value, 0) / values.length;

    case "minimum":
      return Math.min(...values);

    case "maximum":
      return Math.max(...values);

    default:
      return 0;
  }
};
