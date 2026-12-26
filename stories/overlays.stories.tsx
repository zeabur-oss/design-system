import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState, type ReactNode } from "react"
import ArchiveIcon from "~icons/ph/archive"
import CaretLeftIcon from "~icons/ph/caret-left"
import CodeIcon from "~icons/ph/code"
import DotsThreeIcon from "~icons/ph/dots-three"
import GearIcon from "~icons/ph/gear"
import PlugsIcon from "~icons/ph/plugs"
import SignOutIcon from "~icons/ph/sign-out"
import TranslateIcon from "~icons/ph/translate"
import TrashIcon from "~icons/ph/trash"
import WarningIcon from "~icons/ph/warning"

import { Alert, AlertDescription, AlertTitle } from "../src/components/alert"
import { Button } from "../src/components/button"
import {
  ConfirmChanges,
  ConfirmChoice,
  ConfirmChoices,
  ConfirmContent,
  ConfirmFooter,
  ConfirmHeader,
  ConfirmRow,
} from "../src/components/confirm-dialog"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  CommandDialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../src/components/dialog"
import { Drawer } from "../src/components/drawer"
import { Input } from "../src/components/input"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuTrigger,
} from "../src/components/menu"
import { Popover, PopoverContent, PopoverTrigger } from "../src/components/popover"
import { Tooltip } from "../src/components/tooltip"

import { copy } from "./confirm-dialog-copy"

const meta = {
  title: "Components/Overlays",
  parameters: { controls: { disable: true } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const DialogStory: Story = {
  name: "Dialog",
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="secondary-destructive" onClick={() => setOpen(true)}>
          Delete service
        </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete this service?</DialogTitle>
              <DialogDescription>Its deployments and volumes go with it.</DialogDescription>
            </DialogHeader>
            <DialogBody>You can’t recover the files after deletion.</DialogBody>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
              <Button variant="destructive" onClick={() => setOpen(false)}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    )
  },
}

export const CommandPalette: Story = {
  name: "Command palette",
  render: () => {
    const [open, setOpen] = useState(false)
    const [query, setQuery] = useState("")
    const items = ["Deployments", "Domains", "Environment variables", "Logs", "Settings", "Volumes"]
    const matches = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Search
        </Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <CommandDialogContent>
            <DialogTitle className="sr-only">Search</DialogTitle>
            <div className="p-3">
              <Input
                aria-label="Search"
                placeholder="Type to filter"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <ul className="min-h-0 overflow-y-auto px-3 pb-3">
              {matches.map((item) => (
                <li key={item} className="flex min-h-control items-center px-3 text-secondary">
                  {item}
                </li>
              ))}
            </ul>
          </CommandDialogContent>
        </Dialog>
      </>
    )
  },
}

export const DrawerStory: Story = {
  name: "Drawer",
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Review changes
        </Button>
        <Drawer
          open={open}
          onOpenChange={setOpen}
          title="Review changes"
          description="These changes will restart the service."
          footer={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Back
              </Button>
              <Button onClick={() => setOpen(false)}>Apply changes</Button>
            </>
          }
        >
          <ConfirmChanges
            beforeLabel="Previous value"
            afterLabel="New value"
            changes={Array.from({ length: 18 }, (_, i) => ({
              name: "WORKER_" + (i + 1) + "_TIMEOUT",
              label: "Change",
              before: "30s",
              after: "60s",
            }))}
          />
        </Drawer>
      </>
    )
  },
}

export const MenuStory: Story = {
  name: "Menu",
  render: () => (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" icon aria-label="More" />}>
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="start">
        <MenuLabel>Account</MenuLabel>
        <MenuItem>
          <GearIcon aria-hidden="true" />
          Settings
        </MenuItem>
        <MenuItem disabled description="Billing is unavailable during the trial.">
          Billing
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <SignOutIcon aria-hidden="true" />
          Sign out
        </MenuItem>
      </MenuContent>
    </Menu>
  ),
}

export const PopoverStory: Story = {
  name: "Popover",
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="ghost" icon aria-label="Language" />}>
        <TranslateIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent className="w-48">
        {["English", "繁體中文", "简体中文", "日本語"].map((language) => (
          <Button variant="ghost" className="w-full justify-start" key={language}>
            {language}
          </Button>
        ))}
      </PopoverContent>
    </Popover>
  ),
}

export const TooltipStory: Story = {
  name: "Tooltip",
  render: () => (
    <div className="flex gap-3 p-8">
      <Tooltip content="Redeploy the latest commit">
        <Button variant="secondary">Hover me</Button>
      </Tooltip>
      <Tooltip
        content="A longer tooltip wraps at twenty rem, so it never runs off as one long line across the page."
        side="bottom"
      >
        <Button variant="ghost">And me</Button>
      </Tooltip>
    </div>
  ),
}

type Language = { language: keyof typeof copy }
const confirmation = {
  args: { language: "en" },
  parameters: { controls: { disable: false } },
  argTypes: { language: { control: "select", options: Object.keys(copy) } },
} satisfies StoryObj<Language>

/** The dialog's own content, or the YAML behind it. */
function useSource(back: string, children: ReactNode, yaml?: string) {
  const [source, setSource] = useState(false)
  const reset = () => setSource(false)
  if (source)
    return {
      reset,
      view: (
        <pre className="rounded-lg bg-muted p-3 type-mono whitespace-pre-wrap text-main">
          {yaml}
        </pre>
      ),
      secondary: {
        label: (
          <>
            <CaretLeftIcon aria-hidden="true" />
            {back}
          </>
        ),
        onClick: reset,
      },
    }
  return {
    reset,
    view: children,
    secondary: yaml
      ? {
          label: (
            <>
              <CodeIcon aria-hidden="true" />
              YAML
            </>
          ),
          onClick: () => setSource(true),
        }
      : undefined,
  }
}

function Example({
  language,
  title,
  description,
  action,
  variant,
  confirm,
  yaml,
  children,
}: Language & {
  title: string
  description?: string
  action?: string
  variant?: "destructive"
  confirm?: React.ComponentProps<typeof ConfirmFooter>["confirmation"]
  yaml?: string
  children?: ReactNode
}) {
  const t = copy[language]
  const [open, setOpen] = useState(true)
  const { view, secondary, reset } = useSource(t.back, children, yaml)
  return (
    <>
      <div hidden={open}>
        <Button
          variant={variant ? "secondary-destructive" : "secondary"}
          onClick={() => {
            reset()
            setOpen(true)
          }}
        >
          {title}
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <ConfirmContent
          footer={
            <ConfirmFooter
              cancel={action ? t.cancel : t.close}
              confirmation={confirm}
              secondary={secondary}
              action={
                action ? { label: action, variant, onClick: () => setOpen(false) } : undefined
              }
            />
          }
        >
          <ConfirmHeader closeLabel={t.close} title={title} description={description} />
          {view}
        </ConfirmContent>
      </Dialog>
    </>
  )
}

export const DeleteDatabase: StoryObj<Language> = {
  ...confirmation,
  render: ({ language }) => {
    const t = copy[language]
    const [saved, setSaved] = useState(false)
    return (
      <Example
        language={language}
        title={t.database}
        description={t.dataLoss}
        action={t.deleteDatabase}
        variant="destructive"
        confirm={{ name: "orders", prompt: t.prompt }}
        yaml={"database: orders\nsize: 10Gi"}
      >
        <div>
          <ConfirmRow icon={<TrashIcon />} label={t.deleted} detail="10 GiB">
            {t.storage}
          </ConfirmRow>
          <ConfirmRow icon={<PlugsIcon />} label={t.affected}>
            {t.offline}
          </ConfirmRow>
          <ConfirmRow
            icon={<ArchiveIcon />}
            label={t.kept}
            detail={saved ? t.done : t.latest}
            control={
              <Button variant="secondary" disabled={saved} onClick={() => setSaved(true)}>
                {t.backup}
              </Button>
            }
          >
            {t.backups}
          </ConfirmRow>
        </div>
      </Example>
    )
  },
}

export const DeleteService: StoryObj<Language> = {
  ...confirmation,
  render: ({ language }) => {
    const t = copy[language]
    const [disk, setDisk] = useState(false)
    const [domain, setDomain] = useState(true)
    const deletion = disk
      ? { action: t.deleteBoth, confirm: { name: "web", prompt: t.prompt } }
      : { action: t.deleteService }
    const selected = ["web", domain && "shop.example.com", disk && "web-uploads"].filter(Boolean)
    return (
      <Example
        language={language}
        title={t.service}
        description={t.stop}
        {...deletion}
        variant="destructive"
        yaml={selected.map((item) => "- " + item).join("\n")}
      >
        <div>
          <ConfirmRow icon={<TrashIcon />} label={t.deleted}>
            {selected.join(" · ")}
          </ConfirmRow>
          <ConfirmRow icon={<ArchiveIcon />} label={t.kept}>
            {t.shared}
          </ConfirmRow>
        </div>
        <ConfirmChoices label={t.choices}>
          <ConfirmChoice
            label={t.disk}
            detail={t.diskHint}
            checked={disk}
            onCheckedChange={setDisk}
          />
          <ConfirmChoice
            label={t.domain}
            detail={t.domainHint}
            checked={domain}
            onCheckedChange={setDomain}
          />
        </ConfirmChoices>
      </Example>
    )
  },
}

export const Restart: StoryObj<Language> = {
  ...confirmation,
  render: ({ language }) => {
    const t = copy[language]
    return (
      <Example
        language={language}
        title={t.restartTitle}
        description={t.temporary}
        action={t.restart}
        yaml="restart: web"
      />
    )
  },
}

export const ChangedValues: StoryObj<Language> = {
  ...confirmation,
  render: ({ language }) => {
    const t = copy[language]
    return (
      <Example language={language} title={t.saveTitle} description={t.replace} action={t.save}>
        <ConfirmChanges
          beforeLabel={t.before}
          afterLabel={t.after}
          changes={[
            { label: t.remove, name: "NODE_ENV", before: "production" },
            { label: t.edit, name: "CACHE_TTL", before: "60", after: "300" },
            { label: t.add, name: "FEATURE_BANNER", after: "true" },
            { label: t.edit, name: "API_KEY", secret: true, hiddenLabel: t.hidden },
          ]}
        />
      </Example>
    )
  },
}

export const RefusedDeletion: StoryObj<Language> = {
  ...confirmation,
  render: ({ language }) => {
    const t = copy[language]
    return (
      <Example language={language} title={t.service} yaml="service: web">
        <Alert variant="destructive" role="alert">
          <WarningIcon aria-hidden="true" />
          <AlertTitle>{t.refused}</AlertTitle>
          <AlertDescription>{t.reason}</AlertDescription>
        </Alert>
      </Example>
    )
  },
}

export const LongNames: StoryObj<Language> = {
  ...confirmation,
  render: ({ language }) => {
    const t = copy[language]
    const name = "customer-uploads-production-eu-west-2026-archive"
    const [expanded, setExpanded] = useState(true)
    return (
      <Example
        language={language}
        title={t.project + " " + name}
        description={t.permanent}
        action={t.project}
        variant="destructive"
        confirm={{ name, prompt: t.prompt }}
      >
        <div>
          <ConfirmRow
            icon={<TrashIcon />}
            label={t.deleted}
            control={
              <Button
                variant="secondary"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? t.hide : t.show}
              </Button>
            }
            list={
              expanded && (
                <ul className="divide-y divide-rule type-body text-main">
                  <li className="py-2">orders</li>
                  {Array.from({ length: 18 }, (_, i) => (
                    <li key={i} className="py-2">
                      customer-uploads-production-backgroundworker{i + 1}
                    </li>
                  ))}
                </ul>
              )
            }
          >
            {t.services}
          </ConfirmRow>
          <ConfirmRow tone="warn" icon={<WarningIcon />} label={t.unknown} detail={t.risk}>
            {t.check}
          </ConfirmRow>
        </div>
      </Example>
    )
  },
}
