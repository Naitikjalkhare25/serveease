import NotificationsList from '../components/NotificationsList';
import { PageHead } from '../components/shared';
export default function ProviderNotifications() {
  return <div><PageHead title="Notifications" subtitle="Booking updates and platform messages." /><NotificationsList /></div>;
}
