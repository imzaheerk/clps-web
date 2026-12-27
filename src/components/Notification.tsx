import React from "react";
import { Toaster, toast } from "sonner";
import { useTheme } from "@/contexts/ThemeContext";

type MessageType =
  | "error"
  | "success"
  | "info"
  | "warn"
  | "secondary"
  | "contrast";

const TOAST_DURATION_MS = 3500;
let toastInstanceSeq = 0;

function ToastBody({ text }: { text: string }) {
  return (
    <>
      <span className="ck-sonner-text">{text}</span>
      <span className="ck-sonner-progress-track" aria-hidden="true">
        <span className="ck-sonner-progress-fill" />
      </span>
    </>
  );
}

export const showNotification = (message: unknown, type: MessageType) => {
  const text =
    typeof message === "string"
      ? message
      : message instanceof Error
      ? message.message
      : String(message ?? "");

  toastInstanceSeq += 1;
  const id = `${type}:${text}`;
  const content = <ToastBody key={toastInstanceSeq} text={text} />;
  const options = { id, duration: TOAST_DURATION_MS };

  switch (type) {
    case "success":
      toast.success(content, options);
      break;
    case "error":
      toast.error(content, options);
      break;
    case "info":
      toast.info(content, options);
      break;
    case "warn":
      toast.warning(content, options);
      break;
    default:
      toast(content, options);
      break;
  }
};

const SNotification: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Toaster
      theme={theme}
      position="top-right"
      expand
      closeButton
      duration={TOAST_DURATION_MS}
      visibleToasts={4}
      gap={10}
      toastOptions={{
        style: {
          "--ck-toast-duration": `${TOAST_DURATION_MS}ms`,
        } as React.CSSProperties,
        classNames: {
          toast: "ck-sonner-toast",
          title: "ck-sonner-title",
          description: "ck-sonner-desc",
          icon: "ck-sonner-icon",
          closeButton: "ck-sonner-close",
        },
      }}
    />
  );
};

export default SNotification;
