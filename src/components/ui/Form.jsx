// src/components/ui/Form.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function Form({ children, className = "", ...props }) {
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

export function FormSub1(props) {
  return <span {...props} />;
}

export function FormSub2(props) {
  return <span {...props} />;
}

export function FormSub3(props) {
  return <span {...props} />;
}

export function FormSub4(props) {
  return <span {...props} />;
}

export function FormSub5(props) {
  return <span {...props} />;
}

export function FormSub6(props) {
  return <span {...props} />;
}

export function FormSub7(props) {
  return <span {...props} />;
}

export function FormSub8(props) {
  return <span {...props} />;
}

export function FormSub9(props) {
  return <span {...props} />;
}

export function FormSub10(props) {
  return <span {...props} />;
}

export function FormSub11(props) {
  return <span {...props} />;
}

export function useForm() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const FORM_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const FORM_SIZES = {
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
