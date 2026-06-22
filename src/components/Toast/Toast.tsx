import styles from "./Toast.module.css";
import type { ToastProps } from "./types";

export const Toast = ({ message, variant = "success" }: ToastProps) => {
  return <div className={`${styles.toast} ${styles[variant]}`}>{message}</div>;
};
