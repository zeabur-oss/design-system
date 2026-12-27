// @shadcn/lint's no-raw-colors accepts the palettes because the theme declares them (apps still use
// them); this rule rejects them in components and stories.

const PALETTE =
  /^-?[a-z][a-z0-9]*(?:-[a-z0-9]+)*-z(?:Gray|Violet|Orangered)-(?:\d+|accent)(?:\/[\d.]+)?$/
const BLACK_WHITE =
  /^-?(?:bg|text|border(?:-[xytrblse])?|fill|stroke|from|via|to|ring|ring-offset|outline|divide|decoration|caret|accent|shadow|inset-shadow|inset-ring|placeholder)-(?:white|black)(?:\/[\d.]+)?$/

function split(token) {
  let depth = 0
  let start = 0
  for (let i = 0; i < token.length; i++) {
    const c = token[i]
    if (c === "[" || c === "(") depth++
    else if (c === "]" || c === ")") depth--
    else if (c === ":" && depth === 0) start = i + 1
  }
  return {
    variants: token.slice(0, start).split(":"),
    utility: token.slice(start).replace(/^!|!$/g, ""),
  }
}

function utilityOf(token) {
  return split(token).utility
}

const MOVING =
  /^(?:transition(?:-(?:all|transform|translate|scale|rotate|width|height|caret))?|animate-(?:spin|bounce|ping))$/

function unguardedMotionClasses(text) {
  return text.split(/\s+/).filter((token) => {
    if (!token) return false
    const { variants, utility } = split(token)
    return (
      MOVING.test(utility) &&
      !variants.includes("motion-safe") &&
      !variants.includes("motion-reduce")
    )
  })
}

function paletteClasses(text) {
  return text
    .split(/\s+/)
    .filter(
      (token) => token && (PALETTE.test(utilityOf(token)) || BLACK_WHITE.test(utilityOf(token))),
    )
}

function stringVisitor(check) {
  return {
    Literal(node) {
      if (typeof node.value === "string") check(node, node.value)
    },
    TemplateElement(node) {
      check(node, node.value.cooked ?? node.value.raw)
    },
  }
}

const noPaletteClasses = {
  meta: {
    type: "problem",
    docs: {
      description: "Use a semantic colour token, not a palette colour, in components and stories.",
    },
  },
  create(context) {
    const check = (node, text) => {
      for (const token of paletteClasses(text))
        context.report({
          node,
          message: `"${token}" names a palette colour. Use the semantic token for what it is (surface-raised, track, rail, primary, danger, on-primary …; docs/internal/tokens-and-rules.md), or add one in src/tokens.css.`,
        })
    }
    return stringVisitor(check)
  },
}

const noUnguardedMotion = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Guard transitions that move or resize with motion-safe:, or use a motion utility.",
    },
  },
  create(context) {
    const check = (node, text) => {
      for (const token of unguardedMotionClasses(text))
        context.report({
          node,
          message: `"${token}" moves things for people who asked for reduced motion. Prefix it with motion-safe:, or use a motion utility (popup-motion, collapse-motion, swap-in …; the design system's docs/internal/tokens-and-rules.md, "Motion").`,
        })
    }
    return stringVisitor(check)
  },
}

const noCvaOutsideVariants = {
  meta: {
    type: "problem",
    docs: { description: "Define every cva in src/variants/<name>.ts." },
  },
  create(context) {
    if (/[\\/]src[\\/]variants[\\/][^\\/]+\.ts$/.test(context.filename)) return {}
    return {
      CallExpression(node) {
        if (node.callee.type === "Identifier" && node.callee.name === "cva")
          context.report({
            node,
            message:
              "Define this cva in src/variants/<name>.ts and import it: server-rendered pages use those modules without React.",
          })
      },
    }
  },
}

const controls =
  /^(?:.*Button|Input|CopyInput|Textarea|Select|SelectTrigger|Combobox|ComboboxInput|Toggle|ToggleGroup|ToggleGroupItem|Switch|Checkbox|RadioGroup|Radio|RadioOption|Badge|Tabs|TabsList|TabsTrigger|MenuTrigger|PopoverTrigger|Avatar|Meter|MeterStack|LoadingDots|Spinner|PageHeader)$/

function tagOf(node) {
  const tag = node.parent.name
  return tag.property?.name ?? tag.name ?? ""
}

// The parts of an expression that can become the attribute's text.
const parts = {
  JSXExpressionContainer: (node) => [node.expression],
  TemplateLiteral: (node) => [...node.quasis, ...node.expressions],
  CallExpression: (node) => node.arguments,
  ConditionalExpression: (node) => [node.consequent, node.alternate],
  LogicalExpression: (node) => [node.right],
  ArrayExpression: (node) => node.elements,
  ObjectExpression: (node) => node.properties.map((property) => property.key),
}

function strings(node) {
  if (node?.type === "Literal") return typeof node.value === "string" ? [node.value] : []
  if (node?.type === "TemplateElement") return [node.value.raw]
  return parts[node?.type]?.(node).flatMap(strings) ?? []
}

function classes(node) {
  return strings(node.value)
    .flatMap((text) => text.split(/\s+/))
    .map(utilityOf)
}

const noOwnControlHeight = {
  meta: { type: "problem", docs: { description: "Use the shared control height." } },
  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.name !== "className") return
        const tag = tagOf(node)
        if (!controls.test(tag) && !["button", "input", "select", "textarea"].includes(tag)) return
        const height = classes(node).find((name) =>
          /^(?:h|min-h|size)-(?:[789]|10|\[.+\]|\(.+\))$/.test(name),
        )
        if (height)
          context.report({
            node,
            message:
              "Remove " +
              height +
              " from " +
              tag +
              ". Use the component's own height or h-control for native controls.",
          })
      },
    }
  },
}

const noOwnFrame = {
  meta: { type: "problem", docs: { description: "Use Card for a frame." } },
  create(context) {
    if (
      /(?:^|[\\/])src[\\/]components[\\/](?:card|summary-card|draft-bar|illustration)\.tsx$/.test(
        context.filename,
      )
    )
      return {}
    return {
      JSXAttribute(node) {
        if (node.name.name !== "className" || !["div", "section", "ul", "li"].includes(tagOf(node)))
          return
        const names = classes(node)
        if (
          names.includes("border") &&
          names.some((name) => /^rounded-(?:lg|(?:\d+)?xl|full)$/.test(name))
        )
          context.report({ node, message: "Use Card for a rounded frame with a border." })
      },
    }
  },
}

// The value must look like one, so that names such as "my-app" pass.
const spacing =
  /^-?(?:gap(?:-[xy])?|space-[xy]|[pm](?:[xytrblse]|b[se])?)-(\d+(?:\.\d+)?|px|auto|control|tree-indent|fact-label|illustration-inset|\[.+\]|\(.+\))$/
const reset = /^(?:0|auto|\[(?:0(?:[a-z]+|%)?|auto)\])$/

const noOwnSpacing = {
  meta: { type: "problem", docs: { description: "Let layout components set the spacing." } },
  create(context) {
    return stringVisitor((node, text) => {
      for (const token of text.split(/\s+/)) {
        const value = spacing.exec(utilityOf(token))?.[1]
        if (value && !reset.test(value))
          context.report({
            node,
            message: `Remove "${token}". Use Stack or Inline for gaps and the component's own slots for padding.`,
          })
      }
    })
  },
}

const replacements = {
  button: "Button",
  h1: "PageHeader",
  h2: "Section",
  h3: "Section",
  h4: "Section",
  h5: "Section",
  h6: "Section",
  table: "Table",
  input: "Input",
  select: "Select",
  textarea: "Textarea",
  dl: "Facts and Fact",
  hr: "Separator",
}
const inputs = { checkbox: "Checkbox", radio: "RadioGroup", file: null, hidden: null }

function replacementOf(node) {
  const tag = node.name.name
  if (!Object.hasOwn(replacements, tag)) return null
  const value = node.attributes.find((attribute) => attribute.name?.name === "type")?.value
  const type = value?.type === "JSXExpressionContainer" ? value.expression.value : value?.value
  return tag === "input" && Object.hasOwn(inputs, type) ? inputs[type] : replacements[tag]
}

const noRawElements = {
  meta: { type: "problem", docs: { description: "Use the component for this element." } },
  create(context) {
    return {
      JSXOpeningElement(node) {
        const component = replacementOf(node)
        if (component)
          context.report({ node, message: `Use ${component} in place of <${node.name.name}>.` })
      },
    }
  },
}

export default {
  meta: { name: "zeabur" },
  rules: {
    "no-own-spacing": noOwnSpacing,
    "no-raw-elements": noRawElements,
    "no-own-control-height": noOwnControlHeight,
    "no-own-frame": noOwnFrame,
    "no-palette-classes": noPaletteClasses,
    "no-unguarded-motion": noUnguardedMotion,
    "no-cva-outside-variants": noCvaOutsideVariants,
  },
}

export { paletteClasses, unguardedMotionClasses }
