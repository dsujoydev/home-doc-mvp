'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Clock, MapPin, Search, Users } from 'lucide-react';
import { useState } from 'react';

export default function SearchAppointment() {
  const [selectedTab, setSelectedTab] = useState('doctor');

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-xl p-8 -mt-20 relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
            Find Healthcare Services
          </h2>

          <Tabs
            defaultValue="doctor"
            className="w-full"
            onValueChange={(value) => setSelectedTab(value)}
          >
            <TabsList className="grid w-full grid-cols-3 mb-8 p-1 bg-blue-50 rounded-lg">
              <TabsTrigger
                value="doctor"
                className="py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-md"
              >
                Doctor Consultation
              </TabsTrigger>
              <TabsTrigger
                value="nurse"
                className="py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-md"
              >
                Nursing Care
              </TabsTrigger>
              <TabsTrigger
                value="checkup"
                className="py-3 data-[state=active]:bg-blue-600 data-[state=active]:text-white rounded-md"
              >
                Health Checkup
              </TabsTrigger>
            </TabsList>

            <TabsContent value="doctor" className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    Connect with specialized doctors for consultations through
                    video calls, home visits, or WhatsApp. Our network includes
                    over 500+ doctors across Dhaka.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="doctor-search"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Search className="h-4 w-4 text-blue-600" />
                    Find Doctor
                  </label>
                  <div className="relative">
                    <Input
                      id="doctor-search"
                      placeholder="Specialization or doctor name"
                      className="pl-10 py-6 border-gray-300"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="doctor-location"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <MapPin className="h-4 w-4 text-blue-600" />
                    Location
                  </label>
                  <Select>
                    <SelectTrigger
                      id="doctor-location"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select area in Dhaka" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gulshan">Gulshan</SelectItem>
                      <SelectItem value="banani">Banani</SelectItem>
                      <SelectItem value="dhanmondi">Dhanmondi</SelectItem>
                      <SelectItem value="uttara">Uttara</SelectItem>
                      <SelectItem value="mirpur">Mirpur</SelectItem>
                      <SelectItem value="mohammadpur">Mohammadpur</SelectItem>
                      <SelectItem value="bashundhara">Bashundhara</SelectItem>
                      <SelectItem value="motijheel">Motijheel</SelectItem>
                      <SelectItem value="old_dhaka">Old Dhaka</SelectItem>
                      <SelectItem value="khilgaon">Khilgaon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="consultation-type"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Calendar className="h-4 w-4 text-blue-600" />
                    Consultation Type
                  </label>
                  <Select>
                    <SelectTrigger
                      id="consultation-type"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="How would you like to consult?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video Call</SelectItem>
                      <SelectItem value="home">Home Visit</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp Call</SelectItem>
                      <SelectItem value="clinic">Clinic Visit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <label
                    htmlFor="specialization"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Users className="h-4 w-4 text-blue-600" />
                    Specialization
                  </label>
                  <Select>
                    <SelectTrigger
                      id="specialization"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select specialization" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Physician</SelectItem>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="dermatology">Dermatology</SelectItem>
                      <SelectItem value="neurology">Neurology</SelectItem>
                      <SelectItem value="orthopedics">Orthopedics</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="gynecology">Gynecology</SelectItem>
                      <SelectItem value="ent">ENT Specialist</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="preferred-time"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Clock className="h-4 w-4 text-blue-600" />
                    Preferred Time
                  </label>
                  <Select>
                    <SelectTrigger
                      id="preferred-time"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select time slot" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">
                        Morning (8AM - 12PM)
                      </SelectItem>
                      <SelectItem value="afternoon">
                        Afternoon (12PM - 4PM)
                      </SelectItem>
                      <SelectItem value="evening">
                        Evening (4PM - 8PM)
                      </SelectItem>
                      <SelectItem value="night">Night (8PM - 11PM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 mt-4">
                Search Doctors
              </Button>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  New
                </span>
                <p>Now offering 20% discount on first consultation</p>
              </div>
            </TabsContent>

            <TabsContent value="nurse" className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    Get professional nursing care at home. Our trained nurses
                    provide services including elderly care, post-surgery care,
                    and specialized medical assistance.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="nursing-service"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Search className="h-4 w-4 text-blue-600" />
                    Nursing Service
                  </label>
                  <div className="relative">
                    <Input
                      id="nursing-service"
                      placeholder="Type of nursing care needed"
                      className="pl-10 py-6 border-gray-300"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="nurse-location"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <MapPin className="h-4 w-4 text-blue-600" />
                    Location
                  </label>
                  <Select>
                    <SelectTrigger
                      id="nurse-location"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select area in Dhaka" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gulshan">Gulshan</SelectItem>
                      <SelectItem value="banani">Banani</SelectItem>
                      <SelectItem value="dhanmondi">Dhanmondi</SelectItem>
                      <SelectItem value="uttara">Uttara</SelectItem>
                      <SelectItem value="mirpur">Mirpur</SelectItem>
                      <SelectItem value="mohammadpur">Mohammadpur</SelectItem>
                      <SelectItem value="bashundhara">Bashundhara</SelectItem>
                      <SelectItem value="motijheel">Motijheel</SelectItem>
                      <SelectItem value="old_dhaka">Old Dhaka</SelectItem>
                      <SelectItem value="khilgaon">Khilgaon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="care-duration"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Clock className="h-4 w-4 text-blue-600" />
                    Care Duration
                  </label>
                  <Select>
                    <SelectTrigger
                      id="care-duration"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="How long do you need care?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly (4-8 hours)</SelectItem>
                      <SelectItem value="daily">Daily (24 hours)</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <label
                    htmlFor="care-type"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Users className="h-4 w-4 text-blue-600" />
                    Care Type
                  </label>
                  <Select>
                    <SelectTrigger
                      id="care-type"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select type of care" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="elderly">Elderly Care</SelectItem>
                      <SelectItem value="post_surgery">
                        Post-Surgery Care
                      </SelectItem>
                      <SelectItem value="wound">Wound Dressing</SelectItem>
                      <SelectItem value="injection">
                        Injection Administration
                      </SelectItem>
                      <SelectItem value="physiotherapy">
                        Physiotherapy Assistance
                      </SelectItem>
                      <SelectItem value="general">General Nursing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="start-date"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Calendar className="h-4 w-4 text-blue-600" />
                    Start Date
                  </label>
                  <Input
                    id="start-date"
                    type="date"
                    className="py-6 border-gray-300"
                  />
                </div>
              </div>

              <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 mt-4">
                Find Nursing Care
              </Button>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  Popular
                </span>
                <p>24/7 nursing care available with verified professionals</p>
              </div>
            </TabsContent>

            <TabsContent value="checkup" className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    Choose from a variety of health checkup packages designed
                    for different needs and age groups. All tests are conducted
                    by certified labs with home sample collection available.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="health-package"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Search className="h-4 w-4 text-blue-600" />
                    Health Package
                  </label>
                  <div className="relative">
                    <Input
                      id="health-package"
                      placeholder="Search health packages"
                      className="pl-10 py-6 border-gray-300"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="package-type"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Users className="h-4 w-4 text-blue-600" />
                    Package Type
                  </label>
                  <Select>
                    <SelectTrigger
                      id="package-type"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select package type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">
                        Basic Checkup (15 tests)
                      </SelectItem>
                      <SelectItem value="comprehensive">
                        Comprehensive (40+ tests)
                      </SelectItem>
                      <SelectItem value="cardiac">
                        Cardiac Health (Heart specific)
                      </SelectItem>
                      <SelectItem value="diabetes">Diabetes Care</SelectItem>
                      <SelectItem value="women">Women's Health</SelectItem>
                      <SelectItem value="men">Men's Health</SelectItem>
                      <SelectItem value="senior">
                        Senior Citizen Package
                      </SelectItem>
                      <SelectItem value="thyroid">Thyroid Profile</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <label
                    htmlFor="checkup-location"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <MapPin className="h-4 w-4 text-blue-600" />
                    Location
                  </label>
                  <Select>
                    <SelectTrigger
                      id="checkup-location"
                      className="py-6 border-gray-300"
                    >
                      <SelectValue placeholder="Select area in Dhaka" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gulshan">Gulshan</SelectItem>
                      <SelectItem value="banani">Banani</SelectItem>
                      <SelectItem value="dhanmondi">Dhanmondi</SelectItem>
                      <SelectItem value="uttara">Uttara</SelectItem>
                      <SelectItem value="mirpur">Mirpur</SelectItem>
                      <SelectItem value="mohammadpur">Mohammadpur</SelectItem>
                      <SelectItem value="bashundhara">Bashundhara</SelectItem>
                      <SelectItem value="motijheel">Motijheel</SelectItem>
                      <SelectItem value="old_dhaka">Old Dhaka</SelectItem>
                      <SelectItem value="khilgaon">Khilgaon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="preferred-date"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Calendar className="h-4 w-4 text-blue-600" />
                    Preferred Date
                  </label>
                  <Input
                    id="preferred-date"
                    type="date"
                    className="py-6 border-gray-300"
                  />
                </div>
              </div>

              <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 transition-all duration-300 mt-4">
                Find Health Packages
              </Button>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  Offer
                </span>
                <p>Get 15% off on all health packages this month</p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">
                  {selectedTab === 'doctor'
                    ? '500+ Doctors'
                    : selectedTab === 'nurse'
                      ? '200+ Nurses'
                      : '50+ Health Packages'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-full">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">
                  Available across all areas in Dhaka
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Clock className="h-5 w-5 text-blue-600" />
                </div>
                <span className="text-sm text-gray-600">
                  24/7 Service Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
