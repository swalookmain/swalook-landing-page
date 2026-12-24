import Link from 'next/link';
import { FiAward, FiClock, FiHeart, FiRefreshCw, FiShoppingBag, FiUser } from 'react-icons/fi';
import { PhoneScreens, SalonScene, StepScreens, Tank } from '@/components/aqua/Screens';
import Sea from '@/components/aqua/Sea';
import { Buttons, Phone, Pic, Shot, Wave, cx } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import StockBottles from '@/components/reactbits/StockBottles';
import { Cta, Depth, Faq, Feat } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import { BILL_SCREENS, BILL_STEPS, LIFECYCLE, STAFF_PHONE, WHATSAPP_LINK } from '@/lib/salon-copy';
import styles from './Home.module.css';

const PROBLEMS = ['Missed bookings', 'Out of stock again', 'Who stopped coming', 'Salary maths'];

const TRACKED = [
  'Customer Lifecycle',
  'Customer Loyalty',
  'Profitable Services',
  'Total Expenditure',
  'Business Analysis',
  'Staff Management',
  'Salon Target',
];

const INSIGHTS = [
  [FiRefreshCw, 'Customer Lifecycle Tracking'],
  [FiClock, 'Customer Service History'],
  [FiShoppingBag, 'Customer Product Preference'],
  [FiUser, 'Customer Staff Preference'],
  [FiAward, 'High-Value Customers'],
  [FiHeart, 'Memberships and Loyalty'],
];

const WAYS = [
  ['Personalized Customer Engagement', 'Reach out to customers through personalized WhatsApp messages and calls based on their preferences, purchase behavior, and service history.', 'customer-favourites', 'Favourite services, products and stylist of one customer'],
  ['Reward Customer Loyalty', 'Introduce loyalty points that customers earn with every service and redeem on future visits, giving them more reasons to keep coming back.', 'loyalty-points', 'Loyalty points of each customer'],
  ['Create Memberships & Coupons', 'Design attractive membership plans and discount coupons that customers can use on their first and subsequent visits.', 'offer-membership', 'Offering a membership while billing'],
  ['Turn Customers into Brand Advocates', 'Make memberships and coupons transferable, allowing customers to share exclusive benefits with their friends and family, bringing new customers to your salon through referrals.', 'coupons', 'Prepaid coupons in Swalook'],
  ['Drive Repeat Product Sales', "Recommend and sell personalized products based on customers' previous purchases. Automatically remind them when it's time to replenish or top up their favorite products.", 'bill-products', 'Adding products to a bill'],
];

const WHO = [
  ['who-independent', 'A salon owner checks her business on a laptop at the front desk', 'Independent Salons', "Salons operating 1 branch can manage invoicing, appointments, inquiries, expenses, inventory, staff from 1 single platform while tracking the salon's growth from the Unified Dashboard."],
  ['who-branches', 'An owner of several salons beside a screen that shows every branch', 'Salons with Multiple Branches and Locations', 'Several branches managed by a single owner can easily follow customers and performance across every branch and location in 1 single view while managing daily salon operations. Track customer lifecycle journey and retain customers by automated 2-way WhatsApp messages.'],
  ['who-franchise', 'Two staff members of a franchise salon use a tablet at reception', 'Salons Operating on a Franchise Model', "Franchise owners can now keep customer lifecycle, memberships and loyalty consistent across outlets, while tracking how each one performs through Swalook's Unified Dashboard. Swalook enables insights to the owner to see low/non-performing outlets, enabling owners to take actions to help them become profitable."],
];

const MODULES = [
  ['Appointments', 'appointments'],
  ['Invoicing & GST', 'invoices'],
  ['Salon CRM', 'customers'],
  ['WhatsApp', 'whatsapp'],
  ['Inventory', 'inventory'],
  ['Staff & Payroll', 'payroll'],
  ['Loyalty', 'loyalty'],
  ['Analytics', 'analytics'],
];

const FAQS = [
  ['How do we get started with Swalook?', 'Book a demo and our team will show you how Swalook works for your salon.'],
  ['Does Swalook support GST-compliant invoicing?', "Yes. Swalook generates GST-ready invoices with CGST/SGST breakdowns, supports split payments (UPI, card, cash, wallet), and sends digital bills directly to your client's WhatsApp."],
  ['Can we manage multiple branches or franchise outlets?', 'Absolutely. You get a centralized owner dashboard to monitor all branches, sync memberships and loyalty points across outlets, and spot underperforming locations early.'],
  ['How does WhatsApp automation work?', 'Swalook automatically triggers appointment confirmations, feedback requests, birthday offers, and 30/60/90-day win-back messages without any manual effort from your front desk.'],
];

export default function HomePage() {
  return (
    <>
      <section className={cx(aqua.hero, styles.hero)}>
        <div className={aqua.in}>
          <div className={styles.words}>
            <h1 className={styles.title}>Salon Management Software That Helps You Grow</h1>
            <p className={aqua.sub}>Running a Salon is much more than just appointments and billing.</p>
            <p className={aqua.lead}>
              Swalook helps salon owners to retain their current customers, acquire new customers via automated marketing
              activities through WhatsApp, Meta and Google, while managing daily operations like invoicing, appointments,
              inquiries, expenses, inventory, staff and much more.
            </p>
            <Buttons section="home_hero" terms second={<Link href="/free-trial" className={aqua.b2}>Start a Free Trial*</Link>} />
          </div>
        </div>
        <SalonScene />
      </section>

      <Sea tools={[['comb', 0.06, 0.3], ['polish', 0.31, 0.12], ['spray', 0.62, 0.22]]}>
        <div className={aqua.body}>
          <div className={aqua.in}>
            <div className={styles.problems}>{PROBLEMS.map((x) => <p key={x}>{x}</p>)}</div>
            <p className={styles.modules}>
              Salon CRM, Appointments, Billing, Inventory, Staff, WhatsApp Automation, Google Ads, Meta Ads, Analytics,
              Loyalty, Campaigns
            </p>
          </div>
        </div>
      </Sea>

      <section className={styles.hard}>
        <div className={aqua.in}>
          <h2>Getting Customers Is Hard. Losing Them Is Easier.</h2>
          <div className={styles.half}>
            <div>
              <p>
                Salon owners invest significant time, money, and effort in acquiring new customers. Yet, retaining them and
                bringing them back consistently remains a major challenge.
              </p>
              <p>
                Today, most salons still rely on manual WhatsApp messages and SMS to stay connected with customers. Without
                an intelligent CRM or visibility into customer lifecycles, valuable opportunities to re-engage customers are
                often missed, resulting in lost appointments and revenue.
              </p>
            </div>
            <Shot name="ads" alt="Google and Meta Ads in Swalook" rise tilt />
          </div>
          <div className={styles.half}>
            <div>
              <p className={styles.turn}>Swalook changes that entirely.</p>
              <p>
                Swalook automates customer engagement and retention, proactively reaching out to customers at the right time
                with the right message. Its intelligent CRM tracks every customer&apos;s lifecycle, automatically categorizing
                them as New, Active, Dormant, At-Risk, or Lost.
              </p>
              <p>
                By combining lifecycle intelligence with individual service history, Swalook triggers personalized, automated
                communication that brings customers back before they are lost.
              </p>
            </div>
            <Shot name="whatsapp-chat" alt="WhatsApp inbox in Swalook" rise tilt />
          </div>
          <p className={styles.result}>
            The result? Swalook helps salon owners recover over 70% of potentially lost revenue by identifying missed
            opportunities, reactivating inactive customers, and turning one-time visitors into loyal, repeat customers.
          </p>
        </div>
      </section>
      <Depth items={LIFECYCLE} />

      <section className={cx(aqua.deep, styles.crm)}>
        <div className={cx(aqua.in, styles.crmGrid)}>
          <div>
            <h2>Your Salon CRM Should Do More Than Just Store Customer Details.</h2>
            <p>
              One of the biggest concerns for salon owners is losing valuable business data. But the real problem isn&apos;t
              just protecting that data, it&apos;s knowing how to use it effectively.
            </p>
            <p>
              Many salons across India already use software to store information about their customers, staff, inventory, and
              business operations. However, simply collecting data doesn&apos;t translate into business growth. Without
              meaningful insights and analysis, valuable information remains untapped.
            </p>
            <p className={styles.turn}>Swalook takes salon management to the next level.</p>
            <p>
              Powered by AI and intelligent analytics, Swalook goes beyond traditional CRM capabilities. It tracks and
              analyses every aspect of your salon business, from customer behavior and service history to inventory, staff
              performance, and expenses, to give salon owners a clear picture of their overall business performance and
              profitability.
            </p>
            <h3>The Result?</h3>
            <p>
              Salon owners gain actionable insights, understand what&apos;s driving profits and what&apos;s impacting costs,
              and make smarter, data-driven decisions to improve operational efficiency, increase profitability, and
              accelerate business growth.
            </p>
            <p className={styles.turn}>Don&apos;t just collect business data. Turn data into intelligence.</p>
            <Buttons section="home_crm" second={<Link href="/contact" className={aqua.b2}>Talk to an Expert</Link>} />
          </div>
          <div className={styles.crmSide}>
            <div className={styles.menuShot} data-rise="" data-tilt="">
              <Pic name="customers-full" alt="Customers in Swalook, with one customer's profile open" className={styles.screen} />
              <Pic name="crm-menu" alt="The Swalook menu, with Customers selected" className={styles.menuBar} />
            </div>
            <ul className={styles.tracked}>{TRACKED.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <Wave front="var(--white)" back="#0b7896" behind="var(--w6)" />
      <section className={aqua.band}>
        <div className={aqua.in}>
          <StepScreens steps={BILL_STEPS} screens={BILL_SCREENS}>
            <h2>Bill in four steps.</h2>
            <p className={styles.under}>Fast GST-compliant checkout designed for busy salon front desks.</p>
          </StepScreens>
          <Feat title="Bring them back." text="Automated 30/60/90-day win-back messages, appointment reminders, and 1-click booking replies—all running on autopilot.">
            <Shot name="campaigns" alt="Campaigns in Swalook" />
            <div className={aqua.over}><Chat /></div>
          </Feat>
          <Feat flip title="Stock that counts itself." text="Every billed service or retail sale auto-deducts inventory and alerts you before bestsellers run out.">
            <Shot name="stock-list" alt="Product stock in Swalook" />
            <div className={aqua.over}><StockBottles /></div>
          </Feat>
          <Feat title="Attendance in. Salaries out." text="Track staff check-ins, service commissions, and monthly payouts automatically—zero spreadsheet errors.">
            <Shot name="payroll" alt="Payroll in Swalook" />
            <PhoneScreens screens={STAFF_PHONE} className={aqua.over} />
          </Feat>
          <Feat flip title="Every outlet. One view." text="Compare branch revenue, staff utilization, and client retention in real time from one unified dashboard.">
            <Shot name="outlets-overview" alt="All outlets in Swalook" />
          </Feat>
        </div>
      </section>

      <Wave front="var(--w1)" back="var(--bg)" behind="var(--white)" />
      <section className={`${aqua.band} ${aqua.w1}`}>
        <div className={aqua.in}>
          <div className={styles.still}>
            <div>
              <h2>Still Managing Your Salon with Registers, Excel Sheets, or Basic Software?</h2>
              <p className={styles.strong}>
                It&apos;s time to move beyond traditional salon management and embrace Swalook - Your All-in-One Revenue
                Generation Platform.
              </p>
              <p>
                Salon owners no longer need to depend on outdated methods or basic software that simply records transactions.
                Swalook helps you actively generate more revenue by turning customer insights into personalized engagement,
                loyalty, and repeat business.
              </p>
            </div>
            <ul className={styles.boxes}>
              {INSIGHTS.map(([Icon, label]) => (
                <li key={label} data-tilt="">
                  <Icon aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.turn}>Here&apos;s how Swalook helps you grow your salon business:</p>
          <ol className={styles.ways}>
            {WAYS.map(([title, text, image, alt]) => (
              <li key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <Pic name={image} alt={alt} data-rise="" data-tilt="" />
              </li>
            ))}
          </ol>
          <p className={styles.strong}>
            The Result? Higher customer retention, stronger customer loyalty, increased repeat purchases, and a steady stream
            of new customers through referrals.
          </p>
          <p className={styles.measure}>
            With Swalook, you&apos;re not just managing your salon. You&apos;re building a business that continuously generates
            revenue.
          </p>
          <Buttons section="home_grow" second={<Link href="/contact" className={aqua.b2}>Talk to an Expert</Link>} />
        </div>
      </section>
      <Wave front="var(--white)" back="var(--w2)" behind="var(--w1)" />

      <section className={aqua.band}>
        <div className={aqua.in}>
          <h2>Who is Swalook For?</h2>
          <div className={styles.who}>
            {WHO.map(([image, alt, title, text]) => (
              <article key={title}>
                <Pic name={image} alt={alt} data-tilt="" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${aqua.band} ${styles.all}`}>
        <div className={aqua.in}>
          <h2>Everything Your Salon Needs in One Place</h2>
          <Tank items={MODULES} />
        </div>
      </section>

      <Faq items={FAQS} />
      <Cta
        section="home_cta"
        title="Ready to know your salon better?"
        text="Join forward-thinking Indian salon owners turning daily operations into predictable, automated revenue."
        second={<a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className={aqua.b2}>WhatsApp</a>}
      >
        <Phone name="book-4" alt="Booking request sent, on a phone" />
      </Cta>
    </>
  );
}
