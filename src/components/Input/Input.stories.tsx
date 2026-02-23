import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Input/Input",
  component: Input,
  args: {
    label: "Label",
    placeholder: "Type here...",
    clearable: true,
  },
  parameters: { layout: "centered" },
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Text: Story = {
  render: (args) => {
    const [v, setV] = useState("");
    return <Input {...args} type="text" value={v} onChange={setV} />;
  },
};

export const PasswordToggle: Story = {
  render: (args) => {
    const [v, setV] = useState("secret");
    return <Input {...args} type="password" value={v} onChange={setV} />;
  },
};

export const Number: Story = {
  render: (args) => {
    const [v, setV] = useState("12");
    return <Input {...args} type="number" value={v} onChange={setV} />;
  },
};

export const NotClearable: Story = {
  render: (args) => {
    const [v, setV] = useState("Hello");
    return <Input {...args} clearable={false} value={v} onChange={setV} />;
  },
};

export const ErrorState: Story = {
  render: (args) => {
    const [v, setV] = useState("bad value");
    return (
      <Input
        {...args}
        value={v}
        onChange={setV}
        error="This field is required."
      />
    );
  },
};