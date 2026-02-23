import React, { useMemo, useState } from "react";
import "./SidebarMenu.css";

export type SidebarMenuItem = {
  id: string;
  label: string;
  onClick?: () => void;
  children?: SidebarMenuItem[];
};

export type SidebarMenuProps = {
  open: boolean;
  title?: string;
  items: SidebarMenuItem[];
  onClose: () => void;
};

function Chevron({ open }: { open: boolean }) {
  return (
    <span className={["ui-sidebar__chev", open ? "open" : ""].join(" ")}>
      ▶
    </span>
  );
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  open,
  title = "Menu",
  items,
  onClose,
}) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const isExpanded = (id: string) => !!expanded[id];

  const toggle = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const content = useMemo(() => {
    const renderItems = (list: SidebarMenuItem[], level: number) => {
      return (
        <ul className="ui-sidebar__list" data-level={level}>
          {list.map((item) => {
            const hasChildren = !!item.children?.length;
            const opened = hasChildren ? isExpanded(item.id) : false;

            return (
              <li key={item.id} className="ui-sidebar__item">
                <button
                  type="button"
                  className="ui-sidebar__row"
                  onClick={() => {
                    if (hasChildren) toggle(item.id);
                    else item.onClick?.();
                  }}
                >
                  <span className="ui-sidebar__label">{item.label}</span>
                  {hasChildren && <Chevron open={opened} />}
                </button>

                {hasChildren && (
                  <div
                    className={[
                      "ui-sidebar__sub",
                      opened ? "ui-sidebar__sub--open" : "",
                    ].join(" ")}
                  >
                    {renderItems(item.children!, level + 1)}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      );
    };

    return renderItems(items, 1);
  }, [items, expanded]);

  return (
    <div className={["ui-sidebar__root", open ? "open" : ""].join(" ")}>
      <div
        className="ui-sidebar__overlay"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="ui-sidebar" role="dialog" aria-modal="true">
        <div className="ui-sidebar__header">
          <div className="ui-sidebar__title">{title}</div>
          <button className="ui-sidebar__close" onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <div className="ui-sidebar__body">{content}</div>
      </aside>
    </div>
  );
};