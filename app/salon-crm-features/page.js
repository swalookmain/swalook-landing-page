import { Pic, Pool, Shot, Wave } from '@/components/aqua/parts';
import { Chat } from '@/components/aqua/scenes';
import { Buoys, Cta, Faq, Head, Hero, Loop, Rows, Section, Statement } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';
import styles from './Crm.module.css';

const path = '/salon-crm-features';
const title = 'Salon CRM Software for Salons | Customer Management | Swalook';
const description = 'Salon CRM software that keeps customer profiles, visits, and spending in one place. Spot at-risk customers and follow up at the right time.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FLYWHEEL = [
  ['Customer Profiles', 'Keep name, number & details in one profile'],
  ['Customer History', 'See everything a customer has done'],
  ['Visit History', 'Track when customers last visited & frequency'],
  ['Service History', 'See which services each customer has taken'],
  ['Customer Spending', 'See total & average spend per customer'],
  ['Customer Segmentation', 'Group customers as new, active, or at-risk'],
  ['At-Risk Customers', 'Find customers whose visits are slowing down'],
  ['Dormant Customers', "Find customers who haven't visited"],
  ['Follow-Ups', 'Reach out & re-engage on WhatsApp'],
  ['Customer Value', 'Identify high-value & frequent spenders'],
];

const WORKFLOW = [
  ['Customer details are captured', 'Name, contact info, and preferences logged upon first salon visit'],
  ['Visits and services build their history', 'Tracking appointment frequency, services taken, and styling notes'],
  ['CRM identifies patterns (e.g. at risk)', 'AI analyzes visit frequency, identifying active, dormant, or at-risk customers'],
  ['Review recommendations', 'Dashboard flags actionable opportunities and customer lifecycle status'],
  ['Send targeted WhatsApp follow-ups', 'Automated or personalized outreach to re-engage and retain customers'],
];

const KNOW = [
  ['Customer Profiles', "Keep every client's name, number, and details in one place. No more scattered notebooks or lost contacts."],
  ['Customer History', 'See everything a client has done with your salon in a single view, so every conversation starts with context.'],
  ['Visit History', "Track when each customer last visited and how often they come in. You'll always know who's a regular and who's fading."],
  ['Service History', 'See exactly which services each client has taken, so you can recommend the right next treatment.'],
];

const UNDERSTAND = [
  ['Customer Spending', 'View total and average spend per customer, and see where your revenue comes from.'],
  ['Customer Value', 'Identify your high-value, frequent spenders so you can look after the clients who matter most.'],
  ['Customer Segmentation', 'Group customers as new, active, or at-risk automatically, with no spreadsheets or manual sorting.'],
];

const WIN_BACK = [
  ['At-Risk Customers', 'Find clients whose visits are slowing down before they stop coming altogether.'],
  ['Dormant Customers', "Surface customers who haven't visited in a while, so you can bring them back."],
  ['Automated WhatsApp Follow-Ups', 'Reach out and re-engage at-risk and dormant clients automatically on WhatsApp. Swalook handles the follow-up while you focus on your chair.'],
];

const FAQS = [
  ['How does Swalook know when a customer is at-risk or dormant?', "Swalook looks at the days since each customer's last visit. After 30 days they move to Dormant, after 60 days to At-Risk, and after 90 days to Lost, so you know who to contact first."],
  ['Do I need to manually send WhatsApp follow-ups?', 'No. Once you enable your retention rules, Swalook sends personalized WhatsApp messages automatically to at-risk and dormant clients without any manual effort from your front desk.'],
  ['Can I import my existing salon customer list into Swalook CRM?', 'Yes! Our onboarding team helps you import your existing client database so your customer profiles, phone numbers, and history are ready from day one.'],
];

const RELATED = [
  ['/customer-retention', 'Customer Retention'],
  ['/whatsapp-marketing', 'WhatsApp Marketing'],
  ['/salon-membership-software', 'Membership'],
  ['/salon-analytics-software', 'Analytics'],
];

export default function SalonCrmPage() {
  return (
    <>
      <section className={styles.banner}>
        <Pic name="crm-banner" alt="A man touches a glowing Swalook CRM screen that lists his customers" first />
        <div className={aqua.in}>
          <p>
            <b>Swalook CRM:</b> A robust CRM software framework used to record, analyze, and manage a company&apos;s
            interactions with current and potential customers across the entire customer lifecycle. Ask me any question you
            may have.
          </p>
        </div>
      </section>
      <Wave front="var(--bg)" back="#0b7896" behind="var(--w6)" />

      <Hero
        wide
        title="Know Every Customer. Bring Them Back Before They Slip Away"
        text="The Swalook CRM turns every visit into insight and every insight into a WhatsApp follow-up, automatically."
        tools={['comb', 'mirror']}
      >
        <Shot name="customers" alt="Customers in the Swalook CRM, with one customer's profile open" />
      </Hero>

      <Section tone="w1" after="white">
        <Head title="What You Can Do" text="The Customer Lifecycle Flywheel" />
        <Loop nodes={FLYWHEEL} label="What you can do with the Swalook CRM">
          <Chat
            name="Ananya"
            lines={[
              ['me', 'Hi Ananya! It has been 5 weeks since your Balayage. Enjoy 15% off this week.'],
              ['', 'Do you have a slot on Saturday?'],
              ['me', 'Yes! 4 PM with Neha.'],
            ]}
          />
        </Loop>
      </Section>

      <Section tone="deep" after="w1">
        <Head title="Customer History Workflow" text="Automated Lifecycle Journey, From Acquisition to Re-Engagement" />
        <Buoys steps={WORKFLOW} />
      </Section>

      <Section after="deep">
        <Statement lead="Every client who walks into your salon is worth more than one visit, but only if you know who they are and when they're drifting away.">
          <p>
            Swalook captures each customer&apos;s details, preferences, visit history, services taken, and spending in one
            profile from their very first appointment. Our AI then analyzes visit patterns in the background, identifying
            your high-value regulars, flagging customers whose visits are slowing down, and surfacing those who have gone
            dormant.
          </p>
          <p>
            You don&apos;t have to guess who needs attention. Your dashboard shows you exactly where the opportunities are,
            and Swalook sends targeted WhatsApp follow-ups automatically to bring clients back.
          </p>
          <p>
            The result is a customer lifecycle that runs itself: more first-timers become loyal regulars, and fewer clients
            quietly disappear.
          </p>
        </Statement>
      </Section>

      <Section className={styles.breakdown}>
        <Head title="Feature Breakdown" />
        <div className={aqua.stacked}>
          <Rows title="Know Your Customers" items={KNOW} aside={<Pool><Shot name="customer-favourites" alt="One customer's favourite services, products and stylist" /></Pool>} />
          <Rows flip title="Understand Your Business" items={UNDERSTAND} aside={<Pool><Shot name="customers" alt="Customer spending and status in Swalook" /></Pool>} />
          <Rows title="Win Them Back" items={WIN_BACK} aside={<Pool><Shot name="campaigns" alt="WhatsApp campaigns in Swalook" /></Pool>} />
        </div>
      </Section>

      <Faq items={FAQS} related={RELATED} />
      <Cta title="Stop guessing who's coming back." text="Let Swalook show you, and bring them in.">
        <div><Pic name="offer-membership" alt="Offering a membership to a customer while billing" className={aqua.afloatPic} /></div>
      </Cta>
    </>
  );
}
