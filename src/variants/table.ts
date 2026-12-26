import { cva } from "class-variance-authority"

export const tableScrollVariants = cva("relative w-full overflow-auto")
export const tableVariants = cva("w-full caption-bottom type-body")
export const tableHeaderVariants = cva(
  "border-b border-rule bg-plane [&_tr]:hover:bg-transparent",
  {
    variants: { sticky: { true: "sticky top-0 z-1" } },
  },
)
export const tableBodyVariants = cva("divide-y divide-rule")
export const tableFooterVariants = cva("border-t border-rule bg-plane font-medium")
export const tableRowVariants = cva(
  "transition-colors hover:bg-hover has-aria-expanded:bg-hover data-[state=selected]:bg-selected",
)
export const tableHeadVariants = cva(
  "h-10 px-3 text-start align-middle type-meta font-medium whitespace-nowrap text-secondary sm:first:ps-4 sm:last:pe-4 [&:has([role=checkbox])]:pe-0",
)
export const tableCellVariants = cva(
  "px-3 py-2.5 align-middle whitespace-nowrap text-main sm:first:ps-4 sm:last:pe-4 [&:has([role=checkbox])]:pe-0",
)
export const tableCaptionVariants = cva("mt-4 text-xs text-secondary")
