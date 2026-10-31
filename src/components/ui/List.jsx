// src/components/ui/List.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function List({ children, className = "", ...props }) {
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

export function ListSub1(props) {
  return <span {...props} />;
}

export function ListSub2(props) {
  return <span {...props} />;
}

export function ListSub3(props) {
  return <span {...props} />;
}

export function ListSub4(props) {
  return <span {...props} />;
}

export function ListSub5(props) {
  return <span {...props} />;
}

export function ListSub6(props) {
  return <span {...props} />;
}

export function ListSub7(props) {
  return <span {...props} />;
}

export function ListSub8(props) {
  return <span {...props} />;
}

export function ListSub9(props) {
  return <span {...props} />;
}

export function ListSub10(props) {
  return <span {...props} />;
}

export function ListSub11(props) {
  return <span {...props} />;
}

export function useList() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const LIST_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const LIST_SIZES = {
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
