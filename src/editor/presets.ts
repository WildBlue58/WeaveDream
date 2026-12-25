import type { Component } from "./stores/components";
import { createComponentId } from "./stores/utils";

export type PresetId = "landing" | "card" | "form";

interface PresetSpec {
  name: string;
  props: Record<string, unknown>;
  children?: PresetSpec[];
}

function materialize(spec: PresetSpec, parentId?: number): Component {
  const id = createComponentId();
  const children = spec.children?.map((child) => materialize(child, id));
  return {
    id,
    name: spec.name,
    props: { ...spec.props },
    parentId,
    ...(children ? { children } : {}),
  };
}

const presetSpecs: Record<PresetId, PresetSpec> = {
  landing: {
    name: "Container",
    props: {
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "flex-start",
      gap: 14,
      padding: 30,
      margin: 0,
      borderRadius: 18,
      backgroundColor: "#fff4e4",
    },
    children: [
      {
        name: "Text",
        props: {
          content: "WEAVEDREAM  /  LANDING",
          fontSize: 11,
          color: "#8f431f",
          fontWeight: 600,
          lineHeight: 1.6,
          textAlign: "left",
        },
      },
      {
        name: "Title",
        props: {
          level: 2,
          text: "把好想法，织成好页面",
          color: "#24252a",
          fontWeight: 700,
          textAlign: "left",
        },
      },
      {
        name: "Text",
        props: {
          content: "从清晰的组件出发，让团队更快抵达可用的产品。",
          fontSize: 15,
          color: "#625d57",
          fontWeight: "normal",
          lineHeight: 1.8,
          textAlign: "left",
        },
      },
      {
        name: "Button",
        props: {
          type: "primary",
          text: "开始体验",
          size: "large",
          shape: "round",
          block: false,
        },
      },
    ],
  },
  card: {
    name: "Container",
    props: {
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "stretch",
      gap: 0,
      padding: 22,
      margin: 0,
      borderRadius: 18,
      backgroundColor: "#fffaf2",
    },
    children: [
      {
        name: "Card",
        props: { title: "轻量协作版", bordered: true, size: "default" },
        children: [
          {
            name: "Text",
            props: {
              content: "适合正在验证想法的 5 人小组",
              fontSize: 13,
              color: "#625d57",
              fontWeight: "normal",
              lineHeight: 1.7,
            },
          },
          {
            name: "Title",
            props: {
              level: 3,
              text: "¥39 / 月",
              color: "#24252a",
              fontWeight: 700,
              textAlign: "left",
            },
          },
          {
            name: "Button",
            props: {
              type: "primary",
              text: "选择方案",
              size: "middle",
              shape: "round",
            },
          },
        ],
      },
    ],
  },
  form: {
    name: "Container",
    props: {
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "stretch",
      gap: 14,
      padding: 28,
      margin: 0,
      borderRadius: 18,
      backgroundColor: "#fffcf6",
    },
    children: [
      {
        name: "Text",
        props: {
          content: "START A PROJECT  /  申请试用",
          fontSize: 11,
          color: "#8f431f",
          fontWeight: 600,
          lineHeight: 1.6,
        },
      },
      {
        name: "Title",
        props: {
          level: 3,
          text: "申请试用",
          color: "#24252a",
          fontWeight: 700,
          textAlign: "left",
        },
      },
      {
        name: "Text",
        props: {
          content: "留下邮箱，我们会发送下一步接入说明。",
          fontSize: 14,
          color: "#625d57",
          fontWeight: "normal",
          lineHeight: 1.75,
        },
      },
      {
        name: "Input",
        props: {
          placeholder: "name@company.com",
          size: "large",
          allowClear: true,
          type: "email",
        },
      },
      {
        name: "Button",
        props: {
          type: "primary",
          text: "提交申请",
          size: "large",
          block: true,
        },
      },
    ],
  },
};

export function createPreset(id: PresetId, pageId: number): Component {
  return materialize(presetSpecs[id], pageId);
}
