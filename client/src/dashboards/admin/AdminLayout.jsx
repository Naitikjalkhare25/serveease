import { BarChart3, Boxes, CalendarRange, ClipboardCheck, FolderKanban, LayoutDashboard, MessageSquareWarning, ShieldCheck, Users } from 'lucide-react';
import DashboardShell from '../components/DashboardShell';
const NAV = [
  { to:'/admin', label:'Overview', icon:LayoutDashboard, end:true },
  { to:'/admin/users', label:'Manage Users', icon:Users },
  { to:'/admin/providers', label:'Manage Providers', icon:ShieldCheck },
  { to:'/admin/approvals', label:'Provider Approvals', icon:ClipboardCheck },
  { to:'/admin/categories', label:'Manage Categories', icon:FolderKanban },
  { to:'/admin/services', label:'Manage Services', icon:Boxes },
  { to:'/admin/bookings', label:'All Bookings', icon:CalendarRange },
  { to:'/admin/complaints', label:'Complaints', icon:MessageSquareWarning },
  { to:'/admin/reports', label:'Reports & Stats', icon:BarChart3 },
];
export default function AdminLayout() { return <DashboardShell navItems={NAV} accent="brand" />; }
