import type { Meta, StoryObj } from "@storybook/react";
import { useMemo, useState } from "react";
import { SidebarMenu } from "./SidebarMenu";
import type { SidebarMenuItem } from "./SidebarMenu";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof SidebarMenu>;

export const OneLevel: Story = {
  render: () => {
    const [open, setOpen] = useState(true);

    const items = useMemo<SidebarMenuItem[]>(
      () => [
        { id: "home", label: "Home", onClick: () => alert("Home") },
        { id: "profile", label: "Profile", onClick: () => alert("Profile") },
        { id: "settings", label: "Settings", onClick: () => alert("Settings") },
      ],
      []
    );

    return (
      <div style={{ padding: 16 }}>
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
          Open menu
        </button>

        <SidebarMenu open={open} title="Main menu" items={items} onClose={() => setOpen(false)} />
      </div>
    );
  },
};

export const TwoLevelNested: Story = {
  render: () => {
    const [open, setOpen] = useState(true);

    const items = useMemo<SidebarMenuItem[]>(
      () => [
        {
          id: "products",
          label: "Products",
          children: [
            { id: "p-1", label: "New arrivals", onClick: () => alert("New arrivals") },
            { id: "p-2", label: "Best sellers", onClick: () => alert("Best sellers") },
          ],
        },
        {
          id: "company",
          label: "Company",
          children: [
            { id: "c-1", label: "About", onClick: () => alert("About") },
            {
              id: "c-2",
              label: "Careers",
              children: [
                { id: "c-2-1", label: "Open roles", onClick: () => alert("Open roles") },
                { id: "c-2-2", label: "Internships", onClick: () => alert("Internships") },
              ],
            },
          ],
        },
        { id: "contact", label: "Contact", onClick: () => alert("Contact") },
      ],
      []
    );

    return (
      <div style={{ padding: 16 }}>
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
          Open menu
        </button>

        <SidebarMenu open={open} title="Navigation" items={items} onClose={() => setOpen(false)} />
      </div>
    );
  },
};

export const ClosedState: Story = {
  render: () => {
    const items: SidebarMenuItem[] = [{ id: "x", label: "Item" }];
    return <SidebarMenu open={false} title="Closed" items={items} onClose={() => {}} />;
  },
};