// Figma: "04 · Settings" (7:1109) and "11 · Settings billing" (2085:1420). Static data copied from the frames.
import { useState, type ReactNode } from 'react'
import { Banner } from '../components/Banner'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { Tab } from '../components/Tab'
import { TextField } from '../components/TextField'

const framePhone = '021 555 01'

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="card flex flex-col gap-[var(--space-400)] p-[var(--space-600)]">
      <div className="flex flex-col gap-[var(--space-100)]">
        <h2 className="type-heading-h3">{title}</h2>
        <p className="type-caption-regular text-[color:var(--color-fg-secondary)]">{description}</p>
      </div>
      {children}
    </section>
  )
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex items-start gap-[var(--space-500)]">{children}</div>
}

// Frame 04 draws a divider under the tabs, frame 11 does not.
function Tabs({ active }: { active: 'Company' | 'Billing' }) {
  return (
    <nav
      aria-label="Settings sections"
      className={`flex items-start gap-[var(--space-600)] ${
        active === 'Company' ? 'border-b-[length:var(--border-width-100)] border-[var(--color-border-default)]' : ''
      }`}
    >
      <Tab label="Company" active={active === 'Company'} href="#/settings" />
      <Tab label="Users" />
      <Tab label="Notifications" />
      <Tab label="Billing" active={active === 'Billing'} href="#/settings/billing" />
      <Tab label="Integrations" />
    </nav>
  )
}

// ponytail: only the Company and Billing tabs are designed, and Save has nowhere to send to.
export function Settings() {
  const [phone, setPhone] = useState(framePhone)
  const phoneError =
    phone.replace(/\D/g, '').length === 10 ? undefined : 'Incomplete number: 10 digits required.'

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your company information and preferences." />

      <Tabs active="Company" />

      <form
        className="flex flex-col gap-[var(--space-600)]"
        onSubmit={(event) => event.preventDefault()}
        onReset={() => setPhone(framePhone)}
      >
        <Section title="Company information" description="This information appears on your invoices and exports.">
          <Row>
            <TextField label="Legal name" defaultValue="Logistique Lémanique SA" />
            <TextField label="IDE number" defaultValue="CHE-123.456.789" />
          </Row>
          <Row>
            <TextField label="Address" defaultValue="Avenue de la Gare 12" />
            <TextField label="Postcode and city" defaultValue="1003 Lausanne" />
          </Row>
          <Row>
            <TextField label="Billing email" type="email" defaultValue="factures@logistique-lemanique.ch" />
            <TextField
              label="Phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              error={phoneError}
            />
          </Row>
        </Section>

        <Section title="Fleet preferences" description="Units and thresholds used for alerts.">
          <Row>
            <TextField label="Currency" defaultValue="CHF" />
            <TextField label="Distance unit" defaultValue="Kilometers" />
          </Row>
          <Row>
            <TextField
              label="Maintenance alert threshold"
              defaultValue="1,000 km before due date"
              helper="An alert is sent to the site manager."
            />
            {/* The frame draws Time zone in its Focus state, so it takes focus on load. */}
            <TextField label="Time zone" defaultValue="Europe/Zurich" autoFocus />
          </Row>
        </Section>

        <div className="flex justify-end gap-[var(--space-300)]">
          <Button variant="secondary" type="reset">
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </>
  )
}

// ponytail: the card fields are read-only samples, so a real card number can never be typed
// (the audit decision). Save changes goes nowhere, and Cancel only clears the billing contact.
// "Back to invoice" shows only when the page is opened from an invoice
// (#/settings/billing/from-invoice), as in frame 11.
function SettingsBillingScreen({ fromInvoice }: { fromInvoice: boolean }) {
  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your company information and preferences." />
      <Tabs active="Billing" />

      {fromInvoice && (
        <Banner
          type="info"
          title="Update your payment method"
          message="You came from invoice INV-2026-1012. Save a new card, then return to the invoice to try the payment again."
          action={{ label: 'Back to invoice', href: '#/invoices/INV-2026-1012' }}
        />
      )}

      <form className="flex flex-col gap-[var(--space-600)]" onSubmit={(event) => event.preventDefault()}>
        <Section title="Payment method" description="This card is charged for your Trajexo invoices.">
          <Row>
            <TextField label="Name on card" defaultValue="Léa Moreau" />
            <TextField label="Card number" defaultValue="•••• •••• •••• ••••" readOnly />
          </Row>
          <Row>
            <TextField label="Expiry date" defaultValue="MM/YY" readOnly />
            <TextField label="Security code" defaultValue="•••" readOnly />
          </Row>
        </Section>

        <Section title="Billing contact" description="Invoices and receipts are sent to this address.">
          <Row>
            <TextField label="Billing email" type="email" defaultValue="factures@logistique-lemanique.ch" />
            <TextField label="Purchase order reference" defaultValue="PO-2026-0412" />
          </Row>
        </Section>

        <div className="flex gap-[var(--space-400)]">
          <Button type="submit">Save changes</Button>
          <Button variant="secondary" type="reset">
            Cancel
          </Button>
        </div>
      </form>
    </>
  )
}

export const SettingsBilling = () => <SettingsBillingScreen fromInvoice={false} />
export const SettingsBillingFromInvoice = () => <SettingsBillingScreen fromInvoice />
