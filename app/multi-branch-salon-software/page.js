import { Shot } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Columns, Cta, Faq, Feat, Head, Hero, Pair, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/multi-branch-salon-software';
const title = 'Multi-Branch Salon Software | Manage Multiple Salon Locations';
const description = 'Multi-branch salon software to manage customers, staff, appointments, billing and reports across all locations and compare branch performance.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const OWNER = [
  'Full chain-wide P&L and real-time revenue rollups',
  'Branch leaderboard & underperforming outlet alerts',
  'See billing, appointments and team numbers for each outlet in one place.',
  'Centralized pricing, service menus & campaign controls',
];

const MANAGER = [
  'Daily appointments, walk-ins, and billing desk',
  'Staff commissions, attendance & shift schedules',
  'Local inventory alerts and stock consumption',
  "Front-desk WhatsApp inbox without seeing other branches' financials",
];

const FRANCHISE = [
  ['Standardized SOPs & Service Menus', 'Push uniform pricing, combos, and service durations to every outlet in one click.'],
  ['Outlet Performance Reporting', 'See billing, appointments and team numbers for each outlet in one place.'],
  ['Centralized Branded WhatsApp & Ads', 'Run unified Meta/Google ads and festive WhatsApp broadcasts across all locations.'],
  ['Instant New-Outlet Onboarding', 'Clone your master menu, staff roles, and automations to launch a new branch seamlessly.'],
];

const FAQS = [
  ['Can customers redeem memberships and loyalty points at any branch?', 'Yes. Swalook syncs customer profiles, active memberships, and loyalty wallets across your entire chain in real time.'],
  ['How do I track performance across multiple branches?', 'See billing, appointments and team numbers for each outlet in one place.'],
  ["Can I restrict branch managers from seeing other outlets' revenue?", "Absolutely. With granular role-based access control, branch managers only see their assigned outlet's appointments, staff commissions, and local inventory, never chain-wide or sibling branch financials."],
  ['How do I add a new branch?', 'Our team helps you add each new branch to your Swalook account.'],
];

const RELATED = [
  ['/salon-crm-features', 'Salon CRM'],
  ['/salon-management-software', 'Salon Management Software'],
  ['/salon-analytics-software', 'Analytics'],
  ['/salon-dashboard-software', 'Dashboard'],
];

export default function MultiBranchPage() {
  return (
    <>
      <Hero
        wide
        title="All Your Branches. One Unified Dashboard."
        text="Monitor every salon outlet in real time: compare branch revenue, spot underperforming locations early, and keep customer lifecycles, memberships, and loyalty consistent across your entire chain."
        tools={['dryer', 'scissors']}
      >
        <Shot name="outlets-overview" alt="Revenue, profit and bills of every outlet in Swalook" first />
      </Hero>

      <Section>
        <div className={aqua.stacked}>
          <Feat
            title="Consistent Customer Lifecycle Across Every Branch"
            text="Clients get the same automated 30/60/90-day WhatsApp follow-ups and service history tracking no matter which outlet they visit."
          >
            <div className={aqua.center}>
              <Chat
                wide
                name="Your Salon"
                lines={[
                  ['', "Hi! It's been 60 days since your last Keratin treatment. Book your touch-up at any studio and enjoy 15% off."],
                  ['me', 'Can I come to the Powai studio?'],
                  ['', 'Of course. Saturday at 4 PM is free.'],
                ]}
              />
            </div>
          </Feat>
          <Feat
            flip
            title="Memberships & Loyalty Across Outlets"
            text="Clients can buy a membership or earn loyalty points at one branch and redeem them seamlessly at any other branch."
          >
            <Shot name="loyalty-points" alt="Customers with their membership and points in Swalook" />
          </Feat>
        </div>
      </Section>

      <Section tone="deep" after="white">
        <Head title="Every outlet. One view." text="Real-time revenue, branch health, and repeat-visit metrics rolled up automatically across every salon." />
        <Pair big={['outlets', "Each outlet with today's sales and bills in Swalook"]} />
      </Section>

      <Section tone="w2" after="deep">
        <Head title="Built for Owners, Regional Leads, and Branch Managers" />
        <div className={aqua.halves}>
          <div>
            <h3>Salon Owner / HQ View</h3>
            <p>Full access</p>
            <ul className={aqua.points}>{OWNER.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h3>Branch Manager View</h3>
            <p>Scoped to outlet</p>
            <ul className={aqua.points}>{MANAGER.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </Section>

      <Section after="w2">
        <Head title="Scale Your Franchise Model Without Losing Control" text="Everything you need to replicate your flagship salon experience across new cities and franchise partners." />
        <Columns two items={FRANCHISE} />
      </Section>

      <Faq text="Common questions from multi-branch salon owners and franchise teams." items={FAQS} related={RELATED} />
      <Cta title="Ready to Manage All Your Branches From One Place?" text="See how multi-branch salons and franchises scale effortlessly with Swalook." tool="mirror" />
    </>
  );
}
