'use client';

import DoctorList from '@/components/custom/find-doctor/doctor-list';
import FilterSidebar from '@/components/custom/find-doctor/filter-sidebar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';

export default function FindDoctor() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('Any');
  const [feeRange, setFeeRange] = useState([0, 200]);
  const [experienceRange, setExperienceRange] = useState([0, 30]);
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Find a Doctor</h1>

      <div className="flex flex-col md:flex-row gap-8">
        <FilterSidebar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
          selectedAvailability={selectedAvailability}
          setSelectedAvailability={setSelectedAvailability}
          feeRange={feeRange}
          setFeeRange={setFeeRange}
          experienceRange={experienceRange}
          setExperienceRange={setExperienceRange}
        />

        <div className="flex-1">
          <Tabs defaultValue="grid" className="w-full mb-6">
            <div className="flex justify-between items-center mb-4">
              <TabsList>
                <TabsTrigger value="grid" onClick={() => setViewMode('grid')}>
                  Grid View
                </TabsTrigger>
                <TabsTrigger value="list" onClick={() => setViewMode('list')}>
                  List View
                </TabsTrigger>
              </TabsList>
              <Select defaultValue="relevance">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="experience">Experience</SelectItem>
                  <SelectItem value="fee">Fee: Low to High</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <TabsContent value="grid">
              <DoctorList
                searchTerm={searchTerm}
                selectedDepartment={selectedDepartment}
                selectedAvailability={selectedAvailability}
                feeRange={feeRange}
                experienceRange={experienceRange}
                viewMode="grid"
              />
            </TabsContent>
            <TabsContent value="list">
              <DoctorList
                searchTerm={searchTerm}
                selectedDepartment={selectedDepartment}
                selectedAvailability={selectedAvailability}
                feeRange={feeRange}
                experienceRange={experienceRange}
                viewMode="list"
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
