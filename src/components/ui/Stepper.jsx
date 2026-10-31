// src/components/ui/Stepper.jsx
"use client";
import React, { useState, useCallback, useMemo } from "react";

export default function Stepper({ children, className = "", ...props }) {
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

export function StepperSub1(props) {
  return <span {...props} />;
}

export function StepperSub2(props) {
  return <span {...props} />;
}

export function StepperSub3(props) {
  return <span {...props} />;
}

export function StepperSub4(props) {
  return <span {...props} />;
}

export function StepperSub5(props) {
  return <span {...props} />;
}

export function StepperSub6(props) {
  return <span {...props} />;
}

export function StepperSub7(props) {
  return <span {...props} />;
}

export function StepperSub8(props) {
  return <span {...props} />;
}

export function StepperSub9(props) {
  return <span {...props} />;
}

export function StepperSub10(props) {
  return <span {...props} />;
}

export function StepperSub11(props) {
  return <span {...props} />;
}

export function useStepper() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);
  const close = useCallback(() => setOpen(false), []);
  const openFn = useCallback(() => setOpen(true), []);
  return { open, toggle, close, openFn };
}

export const STEPPER_VARIANTS = {
  primary: "primary",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  danger: "danger",
};

export const STEPPER_SIZES = {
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
