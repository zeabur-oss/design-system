import type { Meta, StoryObj } from "@storybook/react-vite"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { Badge } from "../src/components/badge"
import { Button } from "../src/components/button"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../src/components/chart"
import { Section } from "../src/components/section"
import { Card } from "../src/components/card"
import { Fact, Facts } from "../src/components/facts"
import {
  Table,
  TableBody,
  TableCell,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "../src/components/table"
import { Term, TermDetail } from "../src/components/term"

const meta = {
  title: "Components/Data",
  parameters: { controls: { disable: true } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const rows = [
  { domain: "app.example.com", status: "ok", label: "Verified", region: "Tokyo" },
  { domain: "api.example.com", status: "progress", label: "Verifying", region: "Taipei" },
  { domain: "old.example.com", status: "fail", label: "Failed", region: "Frankfurt" },
] as const

function Rows() {
  return (
    <>
      <TableCaption className="sr-only">Domains</TableCaption>
      <TableHeader sticky>
        <TableRow>
          <TableHead>Domain</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Region</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.domain}>
            <TableCell className="type-mono">{row.domain}</TableCell>
            <TableCell>
              <Badge variant={row.status}>{row.label}</Badge>
            </TableCell>
            <TableCell className="text-secondary">{row.region}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export const Tables: Story = {
  render: () => (
    <div className="flex max-w-3xl flex-col gap-6">
      <Card>
        <Table scrollClassName="max-h-32">
          <Rows />
        </Table>
      </Card>
    </div>
  ),
}

const config = {
  web: { label: "web", color: "var(--chart-1)" },
  worker: { label: "worker", color: "var(--chart-2)" },
} satisfies ChartConfig

const data = Array.from({ length: 24 }, (_, hour) => ({
  hour: `${hour}:00`,
  web: Math.round(30 + 20 * Math.sin(hour / 3)),
  worker: Math.round(15 + 10 * Math.cos(hour / 4)),
}))

export const Chart: Story = {
  render: () => (
    <ChartContainer config={config} className="h-64 w-full max-w-2xl">
      <AreaChart data={data} margin={{ left: 0, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="hour" tickLine={false} axisLine={false} minTickGap={24} />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Area dataKey="web" stroke="var(--chart-1)" fill="var(--chart-1)" fillOpacity={0.12} />
        <Area dataKey="worker" stroke="var(--chart-2)" fill="var(--chart-2)" fillOpacity={0.12} />
      </AreaChart>
    </ChartContainer>
  ),
}

export const Terms: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-6">
      <Section
        title={<Term detail="Service">Private network</Term>}
        note="Only services in this cluster can reach this address."
        action={<Button variant="secondary">Add domain</Button>}
      >
        <Card>
          <Facts>
            <Fact label={<Term detail="requests.memory">Memory reserved</Term>}>
              <code>128Mi</code>
            </Fact>
            <Fact label={<TermDetail>ClusterIP</TermDetail>}>
              <code>10.43.0.12</code>
            </Fact>
          </Facts>
        </Card>
      </Section>
    </div>
  ),
}
