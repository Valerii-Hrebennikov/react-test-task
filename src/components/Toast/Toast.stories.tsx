import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Toast } from "./Toast";
import type { ToastType } from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Feedback/Toast",
  component: Toast,
  parameters: { layout: "centered" },
  argTypes: {
    type: {
      control: "select",
      options: ["success", "error", "warning", "info"] satisfies ToastType[],
    },
  },
  args: {
    type: "info",
    duration: 2500,
    closable: true,
    title: "",
    message: "This is a toast notification.",
  },
};
export default meta;

type Story = StoryObj<typeof Toast>;

export const Playground: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <div style={{ display: "grid", gap: 12 }}>
        <button
          style={{
            padding: "10px 14px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,.12)",
            background: "rgba(255,255,255,.05)",
            color: "white",
            cursor: "pointer",
          }}
          onClick={() => setOpen(true)}
        >
          Show Toast
        </button>

        <div style={{ color: "rgba(255,255,255,.6)", fontSize: 13 }}>
          Toast appears bottom-right. It auto closes after duration.
        </div>

        <Toast
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          title={args.title || undefined}
        />
      </div>
    );
  },
};

export const Variants: Story = {
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Toast
          open={open}
          type="success"
          title="Saved"
          message="Your changes were saved."
          duration={4000}
          onClose={() => setOpen(false)}
        />
      </>
    );
  },
};