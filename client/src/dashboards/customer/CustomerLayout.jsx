import { CalendarCheck, Home, LayoutDashboard, MessageSquareWarning, Star, Bell, UserCog } from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
const NAV = [
  { to:'/customer', label:'Overview', icon:LayoutDashboard, end:true },
  { to:'/customer/browse', label:'Browse Services', icon:Home },
  { to:'/customer/bookings', label:'My Bookings', icon:CalendarCheck },
  { to:'/customer/notifications', label:'Notifications', icon:Bell },
  { to:'/customer/reviews', label:'My Reviews', icon:Star },
  { to:'/customer/complaints', label:'Complaints', icon:MessageSquareWarning },
  { to:'/customer/profile', label:'Profile Settings', icon:UserCog },
];
export default function CustomerLayout() { return <DashboardShell navItems={NAV} />; }
