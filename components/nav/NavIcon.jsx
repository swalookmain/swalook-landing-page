import { FaWhatsapp } from 'react-icons/fa6';
import {
  FiAward, FiBarChart2, FiCalendar, FiFileText, FiGift, FiLogIn, FiMapPin, FiPackage, FiPhoneCall, FiPlayCircle,
  FiRefreshCw, FiSend, FiShoppingBag, FiSmartphone, FiUserCheck, FiUserPlus, FiUsers,
} from 'react-icons/fi';

const ICONS = {
  '/salon-crm-features': FiUsers,
  '/customer-retention': FiRefreshCw,
  '/salon-membership-software': FiAward,
  '/salon-loyalty-program-software': FiGift,
  '/salon-inquiry-management': FiPhoneCall,
  '/salon-appointment-scheduling-software': FiCalendar,
  '/salon-invoice-software': FiFileText,
  '/salon-inventory-management-software': FiPackage,
  '/salon-staff-attendance-software': FiUserCheck,
  '/salon-expense-management-software': FiShoppingBag,
  '/salon-analytics-software': FiBarChart2,
  '/multi-branch-salon-software': FiMapPin,
  '/customer-acquisition': FiUserPlus,
  '/whatsapp-marketing': FaWhatsapp,
  '/salon-marketing': FiSend,
  '/mobile-app': FiSmartphone,
  '/book-demo': FiPlayCircle,
};

export const iconOf = (href) => ICONS[href];

export default function NavIcon({ href }) {
  const Icon = ICONS[href] || FiLogIn;
  return <Icon aria-hidden="true" />;
}
