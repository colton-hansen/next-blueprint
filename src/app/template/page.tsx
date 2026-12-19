"use client";

import { Search, Filter, Globe, Layers, SlidersHorizontal, createLucideIcon, Newspaper, MessagesCircle, Telescope, UserRound } from "lucide-react";
import { CheckboxList } from "./_components/checkbox-list";
import { ColDiv } from "./_components/col-div";
import { CustomSelect } from "./_components/custom-select";
import { DefaultButton } from "./_components/default-button";
import { Input } from "./_components/input";
import { RowDiv } from "./_components/row-div";
import { SegmentedSelect } from "./_components/segmented-select";
import { Tag } from "./_components/tag";
import { TemplateNavigation } from "./_components/template-navigation";
import { ToggleRow } from "./_components/toggle-row";
import "./variables.css";

const inputPreviewProps = {
  icon: Search,
  placeholderKey: "Product.searchPlaceholder",
};

const defaultButtonPreviewProps = {
  icon: Filter,
  labelKey: "Product.filters",
};

const toggleRowPreviewProps = {
  icon: Search,
  placeholderKey: "Template.toggleValue",
};

const colDivPreviewProps = {
  gap: 0,
};

const selectPreviewProps = {
  title: "Product.filters",
  items: [
    { title: "Product.anyFormat", icon: SlidersHorizontal },
    { title: "Product.anyLevel", icon: Layers },
    { title: "Product.anyTime", icon: Globe },
  ],
};

const checkboxPreviewProps = {
  items: [
    { title: "Product.anyFormat", defaultChecked: true },
    { title: "Product.anyLevel" },
    { title: "Product.anyTime", defaultChecked: true },
    { title: "Product.filters", defaultChecked: true },
  ],
};

const tagPreviewProps = [
  { icon: Filter, text: "Product.filters", type: 0 },
  { icon: Filter, text: "React", type: 1 },
  { text: "TypeScript", type: 2 },
] as const;

const AppWindowMacPlus = createLucideIcon("AppWindowMacPlus", [
  ["path", { d: "M12 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7", key: "window" }],
  ["path", { d: "M6 8h.01M10 8h.01M18 14v8m-4-4h8", key: "controls" }],
]);

const navigationPreviewProps = {
  defaultHref: "/",
  items: [
    { href: "/", labelKey: "Demo.discover", icon: Telescope },
    { href: "/create", labelKey: "Product.create", icon: AppWindowMacPlus },
    { href: "/news", labelKey: "Social.news", icon: Newspaper },
    { href: "/messages", labelKey: "Demo.messages", icon: MessagesCircle },
    { href: "/profile", labelKey: "Demo.profile", icon: UserRound },
  ],
};

export default function ComponentPreviewPage() {
  return (
    <main className="relative flex min-h-screen w-full flex-col gap-3 bg-(--page-surface) p-3 text-[15px] font-semibold scheme-dark [--ring:var(--main-accent)] supports-[height:100dvh]:min-h-dvh">
      <Input {...inputPreviewProps} />
      <RowDiv>
        <DefaultButton {...defaultButtonPreviewProps} buttonType={0} />
        <DefaultButton {...defaultButtonPreviewProps} buttonType={1} />
        <DefaultButton {...defaultButtonPreviewProps} buttonType={2} />
      </RowDiv>
      <ToggleRow {...toggleRowPreviewProps} />
      <ColDiv {...colDivPreviewProps}>
        <ToggleRow {...toggleRowPreviewProps} nested />
        <Input {...inputPreviewProps} nested />
      </ColDiv>
      <CustomSelect {...selectPreviewProps} />
      <SegmentedSelect {...selectPreviewProps} />
      <CheckboxList {...checkboxPreviewProps} />
      <RowDiv>
        {tagPreviewProps.map((props) => <Tag key={props.type} {...props} />)}
      </RowDiv>
      <TemplateNavigation {...navigationPreviewProps} />
    </main>
  );
}
