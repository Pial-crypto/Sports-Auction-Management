// src/components/ui/Markdown.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function Markdown({ children, className = "", ...props }) {
  const [state, setState] = useState(null);
  const handleClick = useCallback((e) => {
    if (props.onClick) props.onClick(e);
  }, [props.onClick]);
  const computed = useMemo(() => {
    return { className: `ui-${name.toLowerCase()} ${className}`.trim() };
  }, [className]);

  return (
    <div className={computed.className} onClick={handleClick} {...props}>
      {children}
    </div>
  );
}

export function MarkdownSub1(props) {
  return <span {...props} />;
}

export function MarkdownSub2(props) {
  return <span {...props} />;
}

export function MarkdownSub3(props) {
  return <span {...props} />;
}

export function MarkdownSub4(props) {
  return <span {...props} />;
}

export function MarkdownSub5(props) {
  return <span {...props} />;
}

export function MarkdownSub6(props) {
  return <span {...props} />;
}

export function MarkdownSub7(props) {
  return <span {...props} />;
}

export function MarkdownSub8(props) {
  return <span {...props} />;
}

export function MarkdownSub9(props) {
  return <span {...props} />;
}

export function MarkdownSub10(props) {
  return <span {...props} />;
}

export function MarkdownSub11(props) {
  return <span {...props} />;
}

export function useMarkdown() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const MARKDOWN_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const MARKDOWN_SIZES = {
  xs: "xs",
  sm: "sm",
  md: "md",
  lg: "lg",
  xl: "xl",
};

function helper1(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}

function helper2(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}

function helper3(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}

function helper4(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}

function helper5(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}

function helper6(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}

function helper7(input) {
  if (!input) return null;
  const result = { ...input, helper: true };
  return result;
}
