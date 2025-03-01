'use client';

import DoctorList from '@/components/custom/find-doctor/doctor-list';
import FilterSidebar from '@/components/custom/find-doctor/filter-sidebar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Filter, Grid, List } from 'lucide-react';
import { useState } from 'react';

export default function FindDoctor() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('Any');
  const [feeRange, setFeeRange] = useState([0, 200]);
  const [experienceRange, setExperienceRange] = useState([0, 30]);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-7xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-primary mb-2">
            Find a Doctor
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with the best healthcare professionals tailored to your
            needs
          </p>
        </div>

        <Card className="shadow-lg border-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="flex flex-col lg:flex-row">
              {/* Mobile Filter Toggle */}
              <div className="lg:hidden p-4 border-b">
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2"
                  onClick={() => setShowFiltersMobile(!showFiltersMobile)}
                >
                  <Filter className="h-4 w-4" />
                  {showFiltersMobile ? 'Hide Filters' : 'Show Filters'}
                </Button>
              </div>

              {/* Filter Sidebar */}
              <div
                className={`
                lg:w-80 lg:border-r lg:block
                ${showFiltersMobile ? 'block' : 'hidden'}
              `}
              >
                <div className="p-6">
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
                </div>
              </div>

              {/* Doctor List */}
              <div className="flex-1">
                <Tabs defaultValue="grid" className="w-full">
                  <div className="flex flex-col sm:flex-row justify-between items-center p-6 border-b gap-4">
                    <div className="text-lg font-medium">
                      Showing doctors for{' '}
                      {selectedDepartment !== 'All'
                        ? selectedDepartment
                        : 'all departments'}
                    </div>
                    <div className="flex items-center gap-4">
                      <TabsList className="bg-muted/60">
                        <TabsTrigger
                          value="grid"
                          className="data-[state=active]:bg-background"
                        >
                          <Grid className="h-4 w-4 mr-2" />
                          <span className="hidden sm:inline">Grid</span>
                        </TabsTrigger>
                        <TabsTrigger
                          value="list"
                          className="data-[state=active]:bg-background"
                        >
                          <List className="h-4 w-4 mr-2" />
                          <span className="hidden sm:inline">List</span>
                        </TabsTrigger>
                      </TabsList>
                      <Select defaultValue="relevance">
                        <SelectTrigger className="w-[160px]">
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
                  </div>
                  <div className="p-6">
                    <TabsContent value="grid" className="m-0">
                      <DoctorList
                        searchTerm={searchTerm}
                        selectedDepartment={selectedDepartment}
                        selectedAvailability={selectedAvailability}
                        feeRange={feeRange}
                        experienceRange={experienceRange}
                        viewMode="grid"
                      />
                    </TabsContent>
                    <TabsContent value="list" className="m-0">
                      <DoctorList
                        searchTerm={searchTerm}
                        selectedDepartment={selectedDepartment}
                        selectedAvailability={selectedAvailability}
                        feeRange={feeRange}
                        experienceRange={experienceRange}
                        viewMode="list"
                      />
                    </TabsContent>
                  </div>
                </Tabs>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
