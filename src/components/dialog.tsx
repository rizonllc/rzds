"use client";

import { X } from "lucide-react";
import type { HTMLAttributes } from "react";
import {
  Dialog as AriaDialog,
  DialogTrigger,
  Heading,
  Text,
  type DialogProps as AriaDialogProps,
} from "react-aria-components";
import { tv } from "../lib";
import { Button } from "./button";

export const dialog = tv({
  base: "relative flex min-h-0 flex-1 flex-col gap-4 p-6 outline-none",
});

export const Dialog = ({ className, ...props }: AriaDialogProps) => (
  <AriaDialog {...props} className={dialog({ className })} />
);

export const DialogHeader = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    {...props}
    className={["flex flex-col gap-1.5", className].filter(Boolean).join(" ")}
  />
);

export const DialogTitle = ({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) => (
  <Heading
    slot="title"
    {...props}
    className={["text-xl font-semibold tracking-tight", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export const DialogDescription = ({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) => (
  <Text
    slot="description"
    {...props}
    className={["text-sm text-muted-foreground", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export const DialogBody = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    {...props}
    className={["min-h-0 flex-1 overflow-y-auto", className]
      .filter(Boolean)
      .join(" ")}
  />
);

export const DialogFooter = ({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) => (
  <div
    {...props}
    className={[
      "flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end",
      className,
    ]
      .filter(Boolean)
      .join(" ")}
  />
);

export interface DialogCloseButtonProps {
  "aria-label": string;
  className?: string;
}

export const DialogCloseButton = ({
  className,
  ...props
}: DialogCloseButtonProps) => (
  <Button
    {...props}
    className={["absolute top-3 right-3", className].filter(Boolean).join(" ")}
    size="icon"
    slot="close"
    variant="ghost"
  >
    <X aria-hidden className="size-5" />
  </Button>
);

export { DialogTrigger };
