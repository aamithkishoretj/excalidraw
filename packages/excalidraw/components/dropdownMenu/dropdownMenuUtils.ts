import React from "react";

const getMenuComponent = (component: string) => (children: React.ReactNode) => {
  const comp = React.Children.toArray(children).find(
    (child) =>
      React.isValidElement(child) &&
      typeof child.type !== "string" &&
      //@ts-ignore
      child?.type.displayName &&
      (child.type as React.ComponentType).displayName === component,
  );
  if (!comp) {
    return null;
  }
  return comp;
};

export const getMenuTriggerComponent = getMenuComponent("DropdownMenuTrigger");
export const getMenuContentComponent = getMenuComponent("DropdownMenuContent");
export const getSubMenuTriggerComponent = getMenuComponent(
  "DropdownMenuSubTrigger",
);
export const getSubMenuContentComponent = getMenuComponent(
  "DropdownMenuSubContent",
);
