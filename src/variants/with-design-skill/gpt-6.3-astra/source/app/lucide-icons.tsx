// Gallery adaptation: the run installed lucide-react 1.90.0; the gallery has an older lucide-react whose artwork
// differs for some of these icons. This file holds the exact 1.90.0 icon data for the icons the source uses,
// drawn through the gallery's own lucide-react Icon component with the same classes.
/*
 * ISC License — Copyright (c) 2026 Lucide Icons and Contributors
 * Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby
 * granted, provided that the above copyright notice and this permission notice appear in all copies.
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE.
 *
 * Portions derived from Feather (MIT License) — Copyright (c) 2013-present Cole Bemis
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
 * documentation files (the "Software"), to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software,
 * subject to the above copyright notice and this permission notice appearing in all copies or substantial portions.
 */
import { createElement, forwardRef } from "react";
import { Icon, type IconNode, type LucideIcon, type LucideProps } from "lucide-react";

export type { LucideIcon };

function icon(displayName: string, classes: string, iconNode: IconNode): LucideIcon {
  const Component = forwardRef<SVGSVGElement, LucideProps>(({ className, ...props }, ref) =>
    createElement(Icon, { ref, iconNode, className: className ? `${classes} ${className}` : classes, ...props }),
  );
  Component.displayName = displayName;
  return Component;
}

export const ArrowDownRight = icon("ArrowDownRight", "lucide-arrow-down-right", [["path",{"d":"m7 7 10 10"}],["path",{"d":"M17 7v10H7"}]]);
export const ArrowLeft = icon("ArrowLeft", "lucide-arrow-left", [["path",{"d":"m12 19-7-7 7-7"}],["path",{"d":"M19 12H5"}]]);
export const ArrowRight = icon("ArrowRight", "lucide-arrow-right", [["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]]);
export const ArrowUpRight = icon("ArrowUpRight", "lucide-arrow-up-right", [["path",{"d":"M7 7h10v10"}],["path",{"d":"M7 17 17 7"}]]);
export const BookOpen = icon("BookOpen", "lucide-book-open", [["path",{"d":"M12 5v16"}],["path",{"d":"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]]);
export const Check = icon("Check", "lucide-check", [["path",{"d":"M20 6 9 17l-5-5"}]]);
export const ChevronDown = icon("ChevronDown", "lucide-chevron-down", [["path",{"d":"m6 9 6 6 6-6"}]]);
export const ChevronLeft = icon("ChevronLeft", "lucide-chevron-left", [["path",{"d":"m15 18-6-6 6-6"}]]);
export const ChevronRight = icon("ChevronRight", "lucide-chevron-right", [["path",{"d":"m9 18 6-6-6-6"}]]);
export const ChevronUp = icon("ChevronUp", "lucide-chevron-up", [["path",{"d":"m18 15-6-6-6 6"}]]);
export const CirclePlay = icon("CirclePlay", "lucide-circle-play lucide-play-circle", [["path",{"d":"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"}],["circle",{"cx":"12","cy":"12","r":"10"}]]);
export const Download = icon("Download", "lucide-download", [["path",{"d":"M12 15V3"}],["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{"d":"m7 10 5 5 5-5"}]]);
export const Expand = icon("Expand", "lucide-expand", [["path",{"d":"m15 15 6 6"}],["path",{"d":"m15 9 6-6"}],["path",{"d":"M21 16v5h-5"}],["path",{"d":"M21 8V3h-5"}],["path",{"d":"M3 16v5h5"}],["path",{"d":"m3 21 6-6"}],["path",{"d":"M3 8V3h5"}],["path",{"d":"M9 9 3 3"}]]);
export const Feather = icon("Feather", "lucide-feather", [["path",{"d":"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{"d":"M16 8 2 22"}],["path",{"d":"M17.488 15H9"}]]);
export const FileText = icon("FileText", "lucide-file-text", [["path",{"d":"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{"d":"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{"d":"M10 9H8"}],["path",{"d":"M16 13H8"}],["path",{"d":"M16 17H8"}]]);
export const FolderClosed = icon("FolderClosed", "lucide-folder-closed", [["path",{"d":"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}],["path",{"d":"M2 10h20"}]]);
export const Layers = icon("Layers", "lucide-layers lucide-layers-3", [["path",{"d":"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{"d":"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{"d":"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]);
export const Lightbulb = icon("Lightbulb", "lucide-lightbulb", [["path",{"d":"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{"d":"M9 18h6"}],["path",{"d":"M10 22h4"}]]);
export const Link2 = icon("Link2", "lucide-link-horizontal lucide-link-2", [["path",{"d":"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{"d":"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{"x1":"8","x2":"16","y1":"12","y2":"12"}]]);
export const MapPin = icon("MapPin", "lucide-map-pin", [["path",{"d":"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{"cx":"12","cy":"10","r":"3"}]]);
export const Menu = icon("Menu", "lucide-menu", [["path",{"d":"M4 5h16"}],["path",{"d":"M4 12h16"}],["path",{"d":"M4 19h16"}]]);
export const Mic = icon("Mic", "lucide-mic", [["path",{"d":"M12 19v3"}],["path",{"d":"M19 10v2a7 7 0 0 1-14 0v-2"}],["rect",{"x":"9","y":"2","width":"6","height":"13","rx":"3"}]]);
export const Network = icon("Network", "lucide-network", [["rect",{"x":"16","y":"16","width":"6","height":"6","rx":"1"}],["rect",{"x":"2","y":"16","width":"6","height":"6","rx":"1"}],["rect",{"x":"9","y":"2","width":"6","height":"6","rx":"1"}],["path",{"d":"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{"d":"M12 12V8"}]]);
export const PanelLeft = icon("PanelLeft", "lucide-panel-left lucide-sidebar", [["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2"}],["path",{"d":"M9 3v18"}]]);
export const Pause = icon("Pause", "lucide-pause", [["rect",{"x":"14","y":"3","width":"5","height":"18","rx":"1"}],["rect",{"x":"5","y":"3","width":"5","height":"18","rx":"1"}]]);
export const PenLine = icon("PenLine", "lucide-pen-line lucide-edit-3", [["path",{"d":"M13 21h8"}],["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]]);
export const Play = icon("Play", "lucide-play", [["path",{"d":"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]]);
export const Plus = icon("Plus", "lucide-plus", [["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]]);
export const ScanSearch = icon("ScanSearch", "lucide-scan-search", [["path",{"d":"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{"d":"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{"d":"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{"d":"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{"cx":"12","cy":"12","r":"3"}],["path",{"d":"m16 16-1.9-1.9"}]]);
export const Search = icon("Search", "lucide-search", [["path",{"d":"m21 21-4.34-4.34"}],["circle",{"cx":"11","cy":"11","r":"8"}]]);
export const SquarePen = icon("SquarePen", "lucide-square-pen lucide-pen-box lucide-edit lucide-pen-square", [["path",{"d":"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}],["path",{"d":"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"}]]);
export const Star = icon("Star", "lucide-star", [["path",{"d":"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]]);
export const Sun = icon("Sun", "lucide-sun", [["circle",{"cx":"12","cy":"12","r":"4"}],["path",{"d":"M12 2v2"}],["path",{"d":"M12 20v2"}],["path",{"d":"m4.93 4.93 1.41 1.41"}],["path",{"d":"m17.66 17.66 1.41 1.41"}],["path",{"d":"M2 12h2"}],["path",{"d":"M20 12h2"}],["path",{"d":"m6.34 17.66-1.41 1.41"}],["path",{"d":"m19.07 4.93-1.41 1.41"}]]);
export const Sunrise = icon("Sunrise", "lucide-sunrise", [["path",{"d":"M12 3v6"}],["path",{"d":"M16 17a4 4 0 0 0-8 0"}],["path",{"d":"m19.07 9.93-1.41 1.41"}],["path",{"d":"M2 17h2"}],["path",{"d":"M20 17h2"}],["path",{"d":"M22 21H2"}],["path",{"d":"m4.93 9.93 1.41 1.41"}],["path",{"d":"m9 6 3-3 3 3"}]]);
export const Trash2 = icon("Trash2", "lucide-trash lucide-trash-2", [["path",{"d":"M10 11v6"}],["path",{"d":"M14 11v6"}],["path",{"d":"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{"d":"M3 6h18"}],["path",{"d":"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]]);
export const Unlink = icon("Unlink", "lucide-link-broken lucide-unlink", [["path",{"d":"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13"}],["path",{"d":"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11"}],["path",{"d":"M17 20v2"}],["path",{"d":"M2 7h2"}],["path",{"d":"M20 17h2"}],["path",{"d":"M7 2v2"}]]);
export const Volume2 = icon("Volume2", "lucide-volume-2", [["path",{"d":"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{"d":"M16 9a5 5 0 0 1 0 6"}],["path",{"d":"M19.364 18.364a9 9 0 0 0 0-12.728"}]]);
export const VolumeOff = icon("VolumeOff", "lucide-volume-off", [["path",{"d":"M16 9a5 5 0 0 1 .95 2.293"}],["path",{"d":"M19.364 5.636a9 9 0 0 1 1.889 9.96"}],["path",{"d":"m2 2 20 20"}],["path",{"d":"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}],["path",{"d":"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"}]]);
export const X = icon("X", "lucide-x", [["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]]);
