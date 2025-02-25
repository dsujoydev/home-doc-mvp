'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DoctorStats {
  totalPatients: number;
  totalAppointments: number;
  upcomingAppointments: number;
}

export default function DoctorDashboard() {
  const stats: DoctorStats = {
    totalPatients: 0,
    totalAppointments: 0,
    upcomingAppointments: 0,
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Total Patients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPatients}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Total Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAppointments}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Upcoming Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.upcomingAppointments}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Add appointment list component here */}
          <p className="text-sm text-gray-500">No recent appointments</p>
        </CardContent>
      </Card>
    </div>
  );
}
