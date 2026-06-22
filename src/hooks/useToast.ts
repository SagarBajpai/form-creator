import { useEffect, useState } from "react";

interface ShowToastOptions {
  message: string;
}

export const useToast = () => {
  const [message, setMessage] = useState("");

  const showToast = ({ message }: ShowToastOptions) => {
    setMessage(message);
  };

  useEffect(() => {
    if (!message) {
      return;
    }

    const timeout = setTimeout(() => {
      setMessage("");
    }, 2500);

    return () => clearTimeout(timeout);
  }, [message]);

  return {
    toastMessage: message,
    showToast,
  };
};
