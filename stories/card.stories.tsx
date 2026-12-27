import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "../src/components/badge"
import { Button } from "../src/components/button"
import { Card, CardBody, CardRow } from "../src/components/card"
import { Facts, Fact } from "../src/components/facts"
import { Inline } from "../src/components/inline"
import { Stack } from "../src/components/stack"
import { ListRow } from "../src/components/list-row"
import { PageColumn } from "../src/components/page-column"
import { Section } from "../src/components/section"
import { ActionTile } from "../src/components/action-tile"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../src/components/collapsible"
import { Input } from "../src/components/input"
import { PageHeader } from "../src/components/page-header"
import { Separator } from "../src/components/separator"
import { Popover, PopoverContent, PopoverTrigger } from "../src/components/popover"
import { Stat, StatGroup } from "../src/components/stat"
import {
  SummaryCard,
  SummaryCardActions,
  SummaryCardAside,
  SummaryCardCount,
  SummaryCardFact,
  SummaryCardFacts,
  SummaryCardMain,
  SummaryCardSince,
  SummaryCardStatus,
  SummaryCardWord,
} from "../src/components/summary-card"
import { Switch } from "../src/components/switch"
import CaretDownIcon from "~icons/ph/caret-down"
import CubeIcon from "~icons/ph/cube"
import FileTextIcon from "~icons/ph/file-text"
import TerminalWindowIcon from "~icons/ph/terminal-window"
import CodeIcon from "~icons/ph/code"

const meta = {
  title: "Components/Layout",
  parameters: { controls: { disable: true } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const ContactForm: Story = {
  name: "Stack",
  render: () => (
    <Stack gap="blocks" render={<form />}>
      <Stack gap="content">
        <Stack gap="text">
          <strong>Contact details</strong>
          <p className="text-secondary">We send service updates to this address.</p>
        </Stack>
        <Stack gap="peers">
          <Input aria-label="Name" placeholder="Name" />
          <Input aria-label="Email" type="email" placeholder="Email" />
        </Stack>
      </Stack>
      <Inline gap="items">
        <Button>Save</Button>
        <Button variant="secondary">Cancel</Button>
      </Inline>
    </Stack>
  ),
}

export const ServiceActions: Story = {
  name: "Inline",
  render: () => (
    <Inline gap="items" justify="between">
      <Inline gap="icon">
        <CubeIcon aria-hidden="true" />
        <span>web</span>
      </Inline>
      <Badge variant="ok">Running</Badge>
      <Inline gap="items" render={<ul />}>
        <li>
          <Button variant="secondary">View logs</Button>
        </li>
        <li>
          <Button>Redeploy</Button>
        </li>
      </Inline>
    </Inline>
  ),
}

export const Cards: Story = {
  render: () => (
    <PageColumn width="content">
      <Section
        title="Domains"
        count={2}
        note="Where people reach this service."
        action={<Button variant="secondary">Add domain</Button>}
      >
        <Card>
          <ul>
            <ListRow
              href="#app"
              leading={<CubeIcon aria-hidden="true" />}
              title="app.example.com"
              description="Primary domain"
              meta={<Badge variant="ok">Verified</Badge>}
              actions={<Button variant="ghost">Edit</Button>}
            />
            <ListRow
              href="#www"
              title="www.example.com"
              description="Redirects to app.example.com"
              meta={<Badge variant="progress">Verifying</Badge>}
              actions={<Button variant="ghost">Check DNS</Button>}
            />
          </ul>
        </Card>
      </Section>
      <Section title="Settings">
        <Card footer={<Button>Save</Button>}>
          <CardRow label="Region" description="Where the service runs.">
            <Badge>Tokyo</Badge>
          </CardRow>
          <CardRow label="Sleep when idle" description="Stop after ten minutes without traffic.">
            <Switch defaultChecked aria-label="Sleep when idle" />
          </CardRow>
          <CardRow label="Name">
            <Input aria-label="Name" defaultValue="web" className="w-48" />
          </CardRow>
          <Collapsible>
            <CollapsibleTrigger variant="row">Advanced</CollapsibleTrigger>
            <CollapsibleContent>
              <CardRow label="Health check path">
                <Input aria-label="Health check path" defaultValue="/health" />
              </CardRow>
            </CollapsibleContent>
          </Collapsible>
        </Card>
      </Section>
    </PageColumn>
  ),
}

export const Files: Story = {
  render: () => (
    <Section title="Files" count={2}>
      <Card title="app.yaml" action={<Button variant="ghost">Copy</Button>}>
        <CardBody>
          <code>replicas: 2</code>
        </CardBody>
      </Card>
      <Card title="worker.yaml" action={<Button variant="ghost">Copy</Button>}>
        <CardBody>
          <code>replicas: 1</code>
        </CardBody>
      </Card>
    </Section>
  ),
}

export const Page: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-6">
      <PageHeader
        title="Projects"
        description="Everything you deploy lives in a project."
        actions={<Button>New project</Button>}
      />
      <Separator />
      <PageHeader
        title={<span translate="no">my-service</span>}
        badges={<Badge variant="ok">Running</Badge>}
        actions={<Button variant="secondary">Redeploy</Button>}
      />
      <Card>
        <StatGroup>
          <Stat label="Services" value="12" hint="3 sleeping" />
          <Stat label="Failing" value="1" tone="fail" />
          <Stat label="This month" value="$4.20" hint="of $5.00" />
        </StatGroup>
      </Card>
    </div>
  ),
}

export const Summary: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-4">
      <SummaryCard aria-label="Status">
        <SummaryCardMain>
          <SummaryCardStatus tone="ok">
            <SummaryCardWord>Running</SummaryCardWord>
            <Popover>
              <PopoverTrigger render={<SummaryCardCount />}>
                1/1
                <CaretDownIcon aria-hidden="true" />
              </PopoverTrigger>
              <PopoverContent>
                <p className="p-2 type-meta">web-7c9d8-fghij · Ready</p>
              </PopoverContent>
            </Popover>
          </SummaryCardStatus>
          <SummaryCardSince>12 days ago</SummaryCardSince>
          <SummaryCardFacts>
            <SummaryCardFact label="Source">
              <CubeIcon aria-hidden="true" />
              <span className="truncate type-mono">ghcr.io/example/web:2.4.1</span>
            </SummaryCardFact>
            <SummaryCardFact label="Server">k3d-demo</SummaryCardFact>
          </SummaryCardFacts>
          <SummaryCardActions>
            <Button variant="secondary">Restart</Button>
          </SummaryCardActions>
        </SummaryCardMain>
        <SummaryCardAside>
          <StatGroup>
            <Stat label="CPU" value="0.12 vCPU" hint="of 1 vCPU" />
          </StatGroup>
        </SummaryCardAside>
      </SummaryCard>
      <Section title="Connect">
        <Card>
          <Facts>
            <Fact label="Host">web.demo.svc</Fact>
            <Fact label="Port">8080</Fact>
            <Fact label="Connection string" action={<Button variant="ghost">Copy</Button>}>
              <code translate="no">
                http://web.production-eu-west-1-canary-rollout-2026.demo.svc:8080
              </code>
            </Fact>
          </Facts>
        </Card>
      </Section>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <ActionTile>
          <FileTextIcon aria-hidden="true" />
          Logs
        </ActionTile>
        <ActionTile>
          <TerminalWindowIcon aria-hidden="true" />
          Terminal
        </ActionTile>
        <ActionTile disabled aria-describedby="yaml-reason">
          <CodeIcon aria-hidden="true" />
          YAML
          <span id="yaml-reason">Available after the first deployment.</span>
        </ActionTile>
      </div>
    </div>
  ),
}
