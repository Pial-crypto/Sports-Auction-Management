// src/components/ui/Dialog.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function Dialog({ children, className = "", ...props }) {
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

export function DialogSub1(props) {
  return <span {...props} />;
}

export function DialogSub2(props) {
  return <span {...props} />;
}

export function DialogSub3(props) {
  return <span {...props} />;
}

export function DialogSub4(props) {
  return <span {...props} />;
}

export function DialogSub5(props) {
  return <span {...props} />;
}

export function DialogSub6(props) {
  return <span {...props} />;
}

export function DialogSub7(props) {
  return <span {...props} />;
}

export function DialogSub8(props) {
  return <span {...props} />;
}

export function DialogSub9(props) {
  return <span {...props} />;
}

export function DialogSub10(props) {
  return <span {...props} />;
}

export function DialogSub11(props) {
  return <span {...props} />;
}

export function useDialog() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const DIALOG_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const DIALOG_SIZES = {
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
