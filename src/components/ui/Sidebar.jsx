// src/components/ui/Sidebar.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function Sidebar({ children, className = "", ...props }) {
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

export function SidebarSub1(props) {
  return <span {...props} />;
}

export function SidebarSub2(props) {
  return <span {...props} />;
}

export function SidebarSub3(props) {
  return <span {...props} />;
}

export function SidebarSub4(props) {
  return <span {...props} />;
}

export function SidebarSub5(props) {
  return <span {...props} />;
}

export function SidebarSub6(props) {
  return <span {...props} />;
}

export function SidebarSub7(props) {
  return <span {...props} />;
}

export function SidebarSub8(props) {
  return <span {...props} />;
}

export function SidebarSub9(props) {
  return <span {...props} />;
}

export function SidebarSub10(props) {
  return <span {...props} />;
}

export function SidebarSub11(props) {
  return <span {...props} />;
}

export function useSidebar() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const SIDEBAR_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const SIDEBAR_SIZES = {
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
