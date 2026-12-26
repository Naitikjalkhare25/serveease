import { Bell, CalendarClock, CalendarRange, CheckCircle2, ClipboardList, LayoutDashboard, Star, UserCog, Wrench } from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
const NAV = [
  { to:'/provider', label:'Overview', icon:LayoutDashboard, end:true },
  { to:'/provider/services', label:'My Services', icon:Wrench },
  { to:'/provider/availability', label:'Manage Availability', icon:CalendarClock },
  { to:'/provider/requests', label:'Booking Requests', icon:ClipboardList },
  { to:'/provider/upcoming', label:'Upcoming Jobs', icon:CalendarRange },
  { to:'/provider/completed', label:'Completed Jobs', icon:CheckCircle2 },
  { to:'/provider/reviews', label:'Customer Reviews', icon:Star },
  { to:'/provider/notifications', label:'Notifications', icon:Bell },
  { to:'/provider/profile', label:'Profile Settings', icon:UserCog },
];
export default function ProviderLayout() { return <DashboardShell navItems={NAV} accent="teal" />; }
