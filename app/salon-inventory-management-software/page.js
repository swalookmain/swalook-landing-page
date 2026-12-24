import { Pool, Shot, Strip } from '@/components/aqua/parts';
import StockBottles from '@/components/reactbits/StockBottles';
import { Buoys, Cta, Faq, Head, Hero, Pair, Rows, Section } from '@/components/aqua/sections';
import aqua from '@/components/aqua/aqua.module.css';

const path = '/salon-inventory-management-software';
const title = 'Salon Inventory Management Software | Swalook';
const description = 'Salon inventory management software to track products, stock, purchases and usage. Spot low stock early and stop relying on manual spreadsheets.';

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: 'Swalook', type: 'website', locale: 'en_IN', images: ['/swalook-share.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/swalook-share.jpg'] },
};

const FEATURES = [
  ['Stock Levels', 'Track real-time quantities across backbar consumables and retail shelves.'],
  ['Low-Stock Alerts', 'Get instant notifications before popular shampoos, colors, or serums run out.'],
  ['Product Usage per Service', 'Automatically deduct estimated product quantities whenever a service is billed.'],
  ['Retail Product Sales', 'Sell retail skincare and haircare directly at POS with staff commission tracking.'],
  ['Replenishment Reminders', "Smart reorder prompts based on your salon's weekly consumption velocity."],
  ['Supplier Purchases', 'Create purchase orders, log vendor invoices, and track cost prices effortlessly.'],
];

const STEPS = [
  ['Log Stock & Suppliers', 'Add your products, opening quantities, and vendor details.'],
  ['Map to Services', 'Link backbar consumables to specific salon treatments.'],
  ['Auto-Deduct at Checkout', 'Inventory updates automatically with every completed bill.'],
  ['Reorder on Time', 'Receive low-stock alerts and restock before you run dry.'],
];

const FAQS = [
  ['How does Swalook separate backbar consumables from retail products?', 'When adding a product to Swalook, you can tag it as Backbar, Retail, or Both. Backbar items are linked to service recipes and deducted internally, while Retail items appear on your POS billing screen with GST and staff commission tracking.'],
  ['How does automatic service deduction work at checkout?', 'You can map standard consumption quantities (for example, 30 ml of keratin solution or 1 tube of hair color) to each salon service. Every time that service is billed at checkout, Swalook automatically deducts the mapped quantity from your live stock.'],
  ['Can I create supplier purchase orders and log vendor invoices?', 'Yes. Swalook lets you maintain a directory of your distributors, generate purchase orders directly from low-stock alerts, and record incoming vendor invoices with updated cost prices and batch details.'],
  ['Does Swalook support multi-branch stock visibility?', 'Absolutely. Salon owners with multiple outlets can view stock levels across every branch from a single central dashboard, compare consumption rates, and transfer inventory between locations seamlessly.'],
];

const RELATED = [
  ['/salon-expense-management-software', 'Expenses'],
  ['/salon-invoice-software', 'Billing & POS'],
  ['/salon-analytics-software', 'Analytics'],
];

export default function InventoryPage() {
  return (
    <>
      <Hero
        title="Never Run Out of the Products You Need"
        text="Built for Indian salons to track backbar consumption, retail shelf stock, and supplier purchase orders in one unified dashboard, so every stylist has what they need at the chair."
        tools={['polish', 'spray']}
      >
        <Shot name="inventory" alt="Inventory overview in Swalook" first />
        <div className={aqua.over}><StockBottles /></div>
      </Hero>

      <Section>
        <Rows
          title="Complete Control Over Backbar & Retail"
          items={FEATURES}
          aside={
            <>
              <p className={aqua.asideText}>Every bottle, tube, and serum accounted for, from the moment it arrives from your distributor to the final checkout.</p>
              <Pool><Shot name="service-rules" alt="Products used by each service in Swalook" /></Pool>
              <div className={aqua.gapTop}><Pool><Shot name="usage-log" alt="Stock log: products used, sold and purchased" /></Pool></div>
            </>
          }
        />
      </Section>

      <Section tone="deep" after="white">
        <Head title="Stock that counts itself." text="See every product, pack size, reorder threshold, and retail price in one clean, searchable inventory list." />
        <Pair big={['stock-list', 'Product stock in Swalook']} />
      </Section>

      <Section tone="w2" after="deep">
        <Head title="From Delivery to Chair in 4 Steps" text="A simple, automated workflow designed for busy salon managers and stylists." />
        <Buoys steps={STEPS} />
        <Strip name="stock-health" alt="Stock health, product use and expiry in Swalook" phoneAlt="Stock health and product use in Swalook" className={aqua.gapBig} />
      </Section>

      <Faq after="w2" text="Everything you need to know about managing your salon's inventory with Swalook." items={FAQS} related={RELATED} />
      <Cta title="Ready to Eliminate Salon Stockouts?" text="Streamline your salon's backbar tracking, retail sales, and supplier orders in one place." tool="polish" />
    </>
  );
}
