// src/components/ui/Icon.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function Icon({ children, className = "", ...props }) {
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

export function IconSub1(props) {
  return <span {...props} />;
}

export function IconSub2(props) {
  return <span {...props} />;
}

export function IconSub3(props) {
  return <span {...props} />;
}

export function IconSub4(props) {
  return <span {...props} />;
}

export function IconSub5(props) {
  return <span {...props} />;
}

export function IconSub6(props) {
  return <span {...props} />;
}

export function IconSub7(props) {
  return <span {...props} />;
}

export function IconSub8(props) {
  return <span {...props} />;
}

export function IconSub9(props) {
  return <span {...props} />;
}

export function IconSub10(props) {
  return <span {...props} />;
}

export function IconSub11(props) {
  return <span {...props} />;
}

export function useIcon() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const ICON_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const ICON_SIZES = {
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
