import type { Component } from "../../stores/components";
import type { ButtonProps } from "../../materials/Button";
import type { CardProps } from "../../materials/Card";
import type { ContainerProps } from "../../materials/Container";
import type { DividerProps } from "../../materials/Divider";
import type { ImageProps } from "../../materials/Image";
import type { InputProps } from "../../materials/Input";
import type { TextProps } from "../../materials/Text";
import type { TitleProps } from "../../materials/Title";

export interface EditableProps {
  type?: ButtonProps["type"] | DividerProps["type"] | InputProps["type"];
  text?: string;
  size?: ButtonProps["size"] | CardProps["size"] | InputProps["size"];
  disabled?: boolean;
  loading?: boolean;
  danger?: boolean;
  block?: boolean;
  shape?: ButtonProps["shape"];
  title?: string;
  bordered?: boolean;
  hoverable?: boolean;
  extra?: string;
  flexDirection?: ContainerProps["flexDirection"];
  justifyContent?: ContainerProps["justifyContent"];
  alignItems?: ContainerProps["alignItems"];
  gap?: number;
  depth?: number;
  padding?: number;
  margin?: number;
  backgroundColor?: string;
  border?: string;
  borderRadius?: number;
  minHeight?: number;
  orientation?: DividerProps["orientation"];
  plain?: boolean;
  src?: string;
  width?: ImageProps["width"];
  height?: ImageProps["height"];
  alt?: string;
  objectFit?: ImageProps["objectFit"];
  shadow?: boolean;
  placeholder?: string;
  value?: string;
  maxLength?: number;
  allowClear?: boolean;
  prefix?: string;
  suffix?: string;
  content?: string;
  fontSize?: number;
  color?: string;
  fontWeight?: TextProps["fontWeight"] | TitleProps["fontWeight"];
  textAlign?: TextProps["textAlign"] | TitleProps["textAlign"];
  lineHeight?: TextProps["lineHeight"];
  textDecoration?: TextProps["textDecoration"];
  fontStyle?: TextProps["fontStyle"];
  level?: TitleProps["level"];
  ellipsis?: boolean;
}

export type EditablePropValue = EditableProps[keyof EditableProps] | null;

export interface PropertyEditorProps {
  component: Component;
  currentProps: EditableProps;
  handleChange: (field: keyof EditableProps, value: EditablePropValue) => void;
}

