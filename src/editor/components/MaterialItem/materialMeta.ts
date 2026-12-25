import type { ComponentType } from "react";
import {
  AppstoreOutlined,
  ControlOutlined,
  CreditCardOutlined,
  FileTextOutlined,
  FontColorsOutlined,
  FontSizeOutlined,
  FormOutlined,
  LayoutOutlined,
  MinusOutlined,
  PictureOutlined,
} from "@ant-design/icons";

export const materialGlyphs: Record<string, ComponentType> = {
  Page: FileTextOutlined,
  Container: LayoutOutlined,
  Card: CreditCardOutlined,
  Button: ControlOutlined,
  Text: FontSizeOutlined,
  Title: FontColorsOutlined,
  Input: FormOutlined,
  Image: PictureOutlined,
  Divider: MinusOutlined,
};

export const fallbackMaterialGlyph = AppstoreOutlined;

const labels: Record<string, string> = {
  Page: "页面",
  Container: "容器",
  Card: "卡片",
  Button: "按钮",
  Text: "文本",
  Title: "标题",
  Input: "输入框",
  Image: "图片",
  Divider: "分隔线",
};

export function getMaterialLabel(name: string) {
  return labels[name] ?? name;
}
