---
name: Katsuotz Portfolio
description: A monochrome portfolio for software projects, photography, and writing.
colors:
  canvas-light: '#FAFAFA'
  surface-light: '#FFFFFF'
  deep-light: '#EAEAEA'
  ink-light: '#101010'
  muted-light: '#555555'
  accent-light: '#101010'
  accent-hover-light: '#383838'
  on-accent-light: '#FFFFFF'
  canvas-dark: '#0A0A0A'
  surface-dark: '#151515'
  deep-dark: '#222222'
  ink-dark: '#FAFAFA'
  muted-dark: '#B0B0B0'
  accent-dark: '#FAFAFA'
  accent-hover-dark: '#CCCCCC'
  on-accent-dark: '#0A0A0A'
typography:
  display:
    fontFamily: 'Onest, sans-serif'
    fontSize: 'clamp(4rem, 14vw, 13rem)'
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: '-0.055em'
  headline:
    fontFamily: 'Onest, sans-serif'
    fontSize: 'clamp(2.65rem, 7vw, 6rem)'
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: '-0.04em'
  title:
    fontFamily: 'Onest, sans-serif'
    fontSize: 'clamp(1.5rem, 2.3vw, 2rem)'
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: '-0.03em'
  body:
    fontFamily: 'Onest, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: 'Space Mono, monospace'
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: '0.08em'
    fontFeature: 'normal'
  control:
    fontFamily: 'Space Mono, monospace'
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: '0.01em'
rounded:
  control: '0'
  dialog: '0'
spacing:
  xs: '0.5rem'
  sm: '1rem'
  md: '1.5rem'
  lg: '2rem'
  xl: '3rem'
  2xl: '4.5rem'
  3xl: '7rem'
components:
  button-primary:
    backgroundColor: '{colors.accent-light}'
    textColor: '{colors.on-accent-light}'
    rounded: '0'
    padding: '0.75rem 1.25rem'
    height: '3rem'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.ink-light}'
    rounded: '0'
    padding: '0.75rem 1rem'
    height: '3rem'
  navigation:
    backgroundColor: '{colors.canvas-light}'
    textColor: '{colors.ink-light}'
    rounded: '0'
    padding: '0 1.25rem'
    height: '4.5rem'
  image-caption:
    backgroundColor: 'transparent'
    textColor: '{colors.ink-light}'
    rounded: '0'
    padding: '0'
  grouped-list:
    backgroundColor: 'transparent'
    textColor: '{colors.ink-light}'
    rounded: '0'
    padding: '0'
---

# Design System

## Overview

The homepage opens with a full-screen manga composition. The eyes frame the Katsuotz wordmark on wide screens and sit above it on smaller screens. The pupils repeat the four-point spark from the O. The KO Spark mark anchors the masthead. The About arrow leads to the professional introduction before Selected Work.

Reveal the wordmark and spark on entry. Keep blinking brief and iris tracking subtle. Limit tracking to a mouse with a fine pointer. With reduced motion, keep the artwork still and let the About link jump immediately.

The galleries retain the original colors of screenshots and photography. Project captions pair descriptions with technical metadata.

## Typography

Keep the custom Katsuotz wordmark. Use Onest for headings, names, navigation and body text. Set the hero role, labels, dates and metadata in Space Mono.

## Layout and components

Use square corners, thin rules, and a shared grid. The masthead uses the canvas color and includes the theme control. Mobile destinations use a keyboard-accessible disclosure. Primary actions use high-contrast ink and reverse text. The project viewer shows the screenshot above its description and links to the full image. The footer pairs a single email address with text links to social profiles. Logs retain their console layout and system monospace typography.

Preserve visible focus, keyboard access, Escape dismissal, and reduced-motion behavior.
