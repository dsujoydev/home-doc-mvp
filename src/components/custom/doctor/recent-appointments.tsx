import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function RecentAppointments() {
  return (
    <div className="space-y-8">
      {appointments.map((appointment) => (
        <div key={appointment.id} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarImage src={appointment.avatar} alt="Avatar" />
            <AvatarFallback>{appointment.initials}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">
              {appointment.name}
            </p>
            <p className="text-sm text-muted-foreground">{appointment.time}</p>
          </div>
          <div className="ml-auto font-medium">{appointment.status}</div>
        </div>
      ))}
    </div>
  );
}

const appointments = [
  {
    id: '1',
    name: 'Sarah Johnson',
    time: '2:00 PM',
    status: 'Confirmed',
    avatar: '/placeholder.svg?height=32&width=32',
    initials: 'SJ',
  },
  {
    id: '2',
    name: 'Michael Brown',
    time: '2:30 PM',
    status: 'Confirmed',
    avatar: '/placeholder.svg?height=32&width=32',
    initials: 'MB',
  },
  {
    id: '3',
    name: 'Emma Wilson',
    time: '3:00 PM',
    status: 'Pending',
    avatar: '/placeholder.svg?height=32&width=32',
    initials: 'EW',
  },
  {
    id: '4',
    name: 'James Davis',
    time: '3:30 PM',
    status: 'Confirmed',
    avatar: '/placeholder.svg?height=32&width=32',
    initials: 'JD',
  },
];
