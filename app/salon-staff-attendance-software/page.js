import { PhoneScreens } from '@/components/aqua/Screens';
import { Phone, Pic, Shot } from '@/components/aqua/parts';
import { Buoys, Columns, Cta, Faq, Feat, Head, Hero, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import { STAFF_PHONE } from '@/lib/salon-copy';

const path = '/salon-staff-attendance-software';
const title = 'Salon Staff Management Software | Swalook';
const description = 'Salon staff management software to manage your team\'s profiles, attendance, shifts, performance and commissions from one place, with simple staff reports.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  ['Check-In', 'Mark daily attendance for every team member and see who is present, absent or on leave.'],
  ['Shifts', 'Build weekly stylist rosters, manage staggered shifts, and avoid peak-hour understaffing.'],
  ['Leave', 'Digital leave requests, instant manager approvals, and automatic calendar blocking.'],
  ['Commissions & Incentives', 'Auto-calculate tiered service and retail commissions per stylist on every bill.'],
  ['Salary Calculation', 'One-click monthly payroll combining base salary, overtime, deductions, and earned incentives.'],
  ['Staff Performance', 'Track revenue per stylist, rebooking rates, average ticket size, and client retention.'],
];

const STEPS = [
  ['Set Shifts & Rules', 'Configure working hours, break times, and commission tiers.'],
  ['Track Daily Check-Ins', 'Mark attendance each day and see it for the whole month.'],
  ['Auto-Sync Commissions', 'Every billed service and retail sale updates stylist incentives in real time.'],
  ['Run 1-Click Payroll', 'Export verified attendance, leave, and commission totals for instant salary payout.'],
];

const FAQS = [
  ['How does staff attendance work?', 'Staff attendance is recorded each day in Swalook: present, absent, half day or leave. It then feeds into the salary calculation.'],
  ['Can we set up tiered commissions for different services and retail products?', "Yes. You can configure flat percentages or tiered slab-based commissions per stylist, service category, or retail product. Every completed bill automatically credits the assigned stylist's incentive ledger."],
  ["Does approved leave automatically block the stylist's appointment calendar?", "Yes. As soon as a manager approves a leave request, Swalook automatically blocks that stylist's slots on both the reception booking calendar and your online booking page to prevent double-bookings."],
  ['How does Swalook handle staff transfers across multiple salon branches?', 'You can temporarily or permanently assign stylists to any branch from your central admin panel. Their attendance, shift rosters, and earned commissions stay consolidated under their unified profile for seamless payroll.'],
];

const RELATED = [
  ['/salon-appointment-scheduling-software', 'Appointments'],
  ['/salon-analytics-software', 'Analytics'],
  ['/multi-branch-salon-software', 'Multi-Branch'],
];

export default function StaffPage() {
  return (
    <>
      <Hero
        title="Know Your Team's Attendance, Shifts and Performance"
        text="Track stylist check-ins, build conflict-free shift rosters, automate tiered commissions, and run monthly payroll from one unified salon dashboard."
        tools={['comb', 'razor']}
      >
        <div className={aqua.float}>
          <Phone name="staff-sales" alt="A stylist sees the month's sales on a phone" className={aqua.p2} eager />
          <Phone name="staff-today" alt="A stylist's day: check-in, hours, sales and appointments" className={aqua.p1} eager />
        </div>
      </Hero>

      <Section>
        <Head title="Everything You Need to Manage Your Salon Team" />
        <Columns items={FEATURES} />
        <div className={aqua.gapBig}><Shot name="attendance" alt="Staff attendance in Swalook" className={aqua.framed} rise /></div>
      </Section>

      <Section tone="deep" after="white">
        <Head title="Attendance in. Salaries out." />
        <div className={aqua.pairPhone}>
          <Pic name="payroll" alt="Payroll in Swalook" className={aqua.big} data-rise="" />
          <PhoneScreens screens={STAFF_PHONE} />
        </div>
      </Section>

      <Section after="deep">
        <Feat flip title="Plan holidays and working days">
          <Shot name="salon-calendar" alt="Working days, weekly off and holidays in Swalook" />
        </Feat>
      </Section>

      <Section tone="w2" after="white">
        <Head title="From Daily Check-In to Monthly Payroll in 4 Steps" />
        <Buoys steps={STEPS} />
      </Section>

      <Faq after="w2" items={FAQS} related={RELATED} />
      <Cta title="Ready to Simplify Your Salon's Staff & Payroll?" text="Save hours every week with automated attendance, shift planning, and 1-click commission payouts.">
        <Phone name="staff-pay" alt="A stylist sees the month's pay on a phone" />
      </Cta>
    </>
  );
}
