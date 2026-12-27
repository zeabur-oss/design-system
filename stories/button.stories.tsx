import type { Meta, StoryObj } from "@storybook/react-vite"
import PlusIcon from "~icons/ph/plus"
import TrashIcon from "~icons/ph/trash"

import { Button } from "../src/components/button"
import { Card, CardRow } from "../src/components/card"
import {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuItem,
  MenuCheckboxItem,
  MenuSeparator,
} from "../src/components/menu"
import { SplitButton } from "../src/components/split-button"
import { buttonVariantStyles } from "../src/variants/button"

const variants = Object.keys(buttonVariantStyles) as (keyof typeof buttonVariantStyles)[]

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Deploy" },
  argTypes: {
    variant: { control: "select", options: variants },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Icons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>
        <PlusIcon aria-hidden="true" />
        Add
      </Button>
      <Button variant="secondary" icon aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button variant="ghost" icon aria-label="Adding" loading>
        <PlusIcon aria-hidden="true" />
      </Button>
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button loading>Deploying</Button>
      <Button variant="secondary" loading>
        Saving
      </Button>
      <Button disabled>Disabled</Button>
      <Button variant="destructive">
        <TrashIcon aria-hidden="true" />
        Delete
      </Button>
    </div>
  ),
}

// Each row takes the quiet variant. The solid one is kept for the final confirm.
export const RowActions: Story = {
  render: () => (
    <Card className="w-96">
      {["MacBook Pro", "iPhone"].map((name) => (
        <CardRow key={name} label={name}>
          <Button variant="secondary-destructive">Remove</Button>
        </CardRow>
      ))}
      <CardRow label="YubiKey">
        <Button variant="secondary">Cancel</Button>
        <Button variant="destructive">Remove</Button>
      </CardRow>
    </Card>
  ),
}

export const Actions: Story = {
  render: () => (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>Options</MenuTrigger>
      <MenuContent>
        <MenuCheckboxItem defaultChecked shortcut="⌘L">
          Show logs
        </MenuCheckboxItem>
        <MenuItem disabled description="Requires write access">
          Rename
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="destructive" shortcut="⌘⌫">
          Remove
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
}

const waysToSave = (
  <>
    <MenuItem description="For a file with a password or a key. It is kept too.">
      Save as a secret
    </MenuItem>
    <MenuSeparator />
    <MenuItem description="Takes effect now. A restart brings back the original content.">
      Change only this replica
    </MenuItem>
  </>
)

// Choosing an item runs it. The button never takes over the item chosen last.
export const Split: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-6">
      {(["default", "secondary"] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-4">
          <SplitButton
            variant={variant}
            label="Save and keep"
            description="The service uses this version after a restart too."
            menuLabel="More ways to save"
            onClick={() => {}}
          >
            {waysToSave}
          </SplitButton>
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <SplitButton label="Saving" menuLabel="More ways to save" onClick={() => {}} loading>
          {waysToSave}
        </SplitButton>
        <SplitButton
          label="Save and keep"
          menuLabel="More ways to save"
          onClick={() => {}}
          disabled
        >
          {waysToSave}
        </SplitButton>
      </div>
    </div>
  ),
}
