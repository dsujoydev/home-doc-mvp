import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';
import {
  Calendar,
  CalendarCheck,
  Clock,
  LayoutDashboard,
  Settings,
  UserRound,
} from 'lucide-react';
import type * as React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

// This is sample data.
const data = {
  navMain: [
    {
      title: 'Menu',
      url: '#',
      items: [
        {
          title: 'Overview',
          url: '#',
          icon: LayoutDashboard,
        },
        {
          title: 'Profile',
          url: 'doctor/dashboard/profile',
          icon: UserRound,
        },
        {
          title: 'Schedule',
          url: '#',
          icon: Calendar,
        },
        {
          title: 'Availability',
          url: '#',
          icon: Clock,
        },
        {
          title: 'Appointments',
          url: '#',
          icon: CalendarCheck,
        },
        {
          title: 'Settings',
          url: '#',
          icon: Settings,
        },
      ],
    },
    // {
    //   title: 'Building Your Application',
    //   url: '#',
    //   items: [
    //     {
    //       title: 'Routing',
    //       url: '#',
    //     },
    //     {
    //       title: 'Data Fetching',
    //       url: '#',
    //       isActive: true,
    //     },
    //     {
    //       title: 'Rendering',
    //       url: '#',
    //     },
    //     {
    //       title: 'Caching',
    //       url: '#',
    //     },
    //     {
    //       title: 'Styling',
    //       url: '#',
    //     },
    //     {
    //       title: 'Optimizing',
    //       url: '#',
    //     },
    //     {
    //       title: 'Configuring',
    //       url: '#',
    //     },
    //     {
    //       title: 'Testing',
    //       url: '#',
    //     },
    //     {
    //       title: 'Authentication',
    //       url: '#',
    //     },
    //     {
    //       title: 'Deploying',
    //       url: '#',
    //     },
    //     {
    //       title: 'Upgrading',
    //       url: '#',
    //     },
    //     {
    //       title: 'Examples',
    //       url: '#',
    //     },
    //   ],
    // },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="/placeholder-user.jpg" />
            <AvatarFallback>DR</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold">Dr. John Smith</span>
            <span className="text-xs text-muted-foreground">Cardiologist</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {/* We create a SidebarGroup for each parent. */}
        {data.navMain.map((item) => (
          <SidebarGroup key={item.title}>
            <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {item.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={item.isActive}
                      className="text-lg"
                    >
                      <a href={item.url} className="flex items-center gap-3">
                        {item.icon && <item.icon className="h-4 w-4" />}
                        {item.title}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
