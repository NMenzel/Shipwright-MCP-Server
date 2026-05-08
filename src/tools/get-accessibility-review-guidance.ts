import { z } from "zod";

export const GetAccessibilityReviewGuidanceSchema = z.object({
  componentType: z.string().optional(),
  flowType: z.string().optional(),
  standard: z.enum(["WCAG2.2AA", "EN301549", "BFSG", "general"]).optional(),
});

const BASE_CHECKLIST = [
  "Semantic HTML: use native elements (button, a, input) before custom roles",
  "Keyboard navigation: all functionality reachable via keyboard alone",
  "Visible focus indicators: never suppress outline without replacement",
  "Accessible names: all interactive elements have meaningful labels",
  "ARIA used sparingly: only when no native element exists",
  "Error messages associated with inputs via aria-describedby",
  "Color not the only means of conveying information",
  "Text contrast minimum 4.5:1 (AA), 7:1 preferred (AAA)",
  "UI component contrast minimum 3:1 against backgrounds",
  "No content flashes more than 3 times per second",
  "Motion respects prefers-reduced-motion",
  "Page has descriptive title",
  "Language attribute set on html element",
];

const COMPONENT_EXTRAS: Record<string, string[]> = {
  button: [
    "Button text describes the action, not just 'Click here'",
    "Icon-only buttons have aria-label or visually hidden text",
    "Disabled buttons explained if needed (aria-describedby)",
  ],
  form: [
    "Every input has a visible label (not just placeholder)",
    "Required fields marked (aria-required or HTML required)",
    "Validation errors listed above form and inline",
    "Submit button clearly labeled",
  ],
  modal: [
    "Focus trapped inside modal when open",
    "Escape key closes modal",
    "Focus returns to trigger element on close",
    "Modal has accessible name (aria-labelledby)",
    "Background content marked aria-hidden when modal open",
  ],
  table: [
    "Data tables use th with scope attribute",
    "Complex tables use headers/id associations",
    "Table has accessible caption or summary",
    "Layout tables marked role='presentation'",
  ],
  nav: [
    "Navigation landmark uses nav element",
    "Multiple navs distinguished by aria-label",
    "Current page indicated (aria-current='page')",
  ],
  image: [
    "Informative images have descriptive alt text",
    "Decorative images use alt='' ",
    "Complex images have extended description",
  ],
};

export function getAccessibilityReviewGuidance(rawInput: unknown) {
  const input = GetAccessibilityReviewGuidanceSchema.parse(rawInput);

  const checklist = [...BASE_CHECKLIST];

  const ct = input.componentType?.toLowerCase();
  if (ct) {
    for (const [key, items] of Object.entries(COMPONENT_EXTRAS)) {
      if (ct.includes(key)) {
        checklist.push(...items);
        break;
      }
    }
  }

  const standard = input.standard ?? "WCAG2.2AA";
  const relatedStandards = [standard];
  if (standard === "EN301549") relatedStandards.push("WCAG2.2AA");
  if (standard === "BFSG") relatedStandards.push("WCAG2.2AA", "EN301549");

  const warnings = [
    "AI-assisted review identifies common patterns; it cannot replace manual testing",
    "Screen reader behavior must be tested with actual assistive technology (VoiceOver, NVDA, JAWS)",
    "Dynamic focus management and live regions require runtime verification",
    "AI cannot certify WCAG compliance; human expert review required for compliance claims",
  ];

  return {
    guidance: {
      checklist,
      manualTestingRequired: true,
      warnings,
      relatedStandards,
    },
  };
}
