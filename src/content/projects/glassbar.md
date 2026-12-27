---
title: GlassBar
kind: Tool
order: 1
year: '2026'
role: Solo, directing AI coding agents
summary: A see-through taskbar for Windows 10. It is clear on the desktop and frosts over when you maximize a window.
color: '#8fcbff'
links:
  - label: Website
    href: https://glassbar.jamadri.fyi/
  - label: Code
    href: https://github.com/Jamadriani/glassbar
---

## What it is

GlassBar lets your wallpaper show through the Windows 10 taskbar. Maximize a window and the bar turns to dark frosted glass on that screen. Restore the window and the wallpaper comes back. It sits near the clock and needs no installer, admin access, account or internet connection.

AI coding agents wrote the code, in Rust, and I directed them. It is free and open source.

## Make your own rules

Every look can be changed in one settings file, and saving it is enough to see the result. This part sets the bar for maximized windows:

```toml
[states.maximized]
enabled = true
mode = "acrylic"
color = "#132A50"
opacity = 0.72
```

A second screen can have its own style, and so can a single app.

## Decisions worth explaining

### It stays out of Explorer

GlassBar asks Windows to draw the taskbar differently. It does not load any code into Explorer, the program the taskbar belongs to.

### A typo does not break the bar

If the settings file has a mistake in it when you save, GlassBar keeps the last settings that worked.

### The old taskbar comes back

Choosing Restore Taskbar & Exit puts the normal Windows taskbar back. If the icon near the clock is missing, one command does the same.

## Before you download it

It is made for the Windows 10 taskbar on 64-bit Intel and AMD computers. Windows 11 is not supported. The app is not signed, so Windows may warn you about an unknown publisher. The [security page](https://github.com/Jamadriani/glassbar/blob/main/SECURITY.md#verify-a-download) shows how to check your download.

## Credits

The lighthouse wallpaper was made with an AI image generator. The desktops on this page are simulations, not screenshots. GlassBar is independent of Microsoft.
