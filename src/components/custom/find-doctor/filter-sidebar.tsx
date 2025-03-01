import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

const departments = [
  'All',
  'General Medicine',
  'Cardiology',
  'Pediatrics',
  'Orthopedics',
  'Neurology',
];
const availabilityOptions = [
  'Any',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

interface FilterSidebarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  selectedDepartment: string;
  setSelectedDepartment: (value: string) => void;
  selectedAvailability: string;
  setSelectedAvailability: (value: string) => void;
  feeRange: number[];
  setFeeRange: (value: number[]) => void;
  experienceRange: number[];
  setExperienceRange: (value: number[]) => void;
}

export default function FilterSidebar({
  searchTerm,
  setSearchTerm,
  selectedDepartment,
  setSelectedDepartment,
  selectedAvailability,
  setSelectedAvailability,
  feeRange,
  setFeeRange,
  experienceRange,
  setExperienceRange,
}: FilterSidebarProps) {
  return (
    <div className="w-full md:w-64 space-y-6">
      <div>
        <Label htmlFor="search-doctors">Search by Name</Label>
        <Input
          id="search-doctors"
          placeholder="Search doctors..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full"
        />
      </div>

      <div>
        <Label htmlFor="department-select">Department</Label>
        <Select
          onValueChange={setSelectedDepartment}
          defaultValue={selectedDepartment}
        >
          <SelectTrigger id="department-select">
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept}>
                {dept}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="availability-select">Availability</Label>
        <Select
          onValueChange={setSelectedAvailability}
          defaultValue={selectedAvailability}
        >
          <SelectTrigger id="availability-select">
            <SelectValue placeholder="Select availability" />
          </SelectTrigger>
          <SelectContent>
            {availabilityOptions.map((day) => (
              <SelectItem key={day} value={day}>
                {day}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="fee-range">Consultation Fee Range</Label>
        <Slider
          id="fee-range"
          min={0}
          max={200}
          step={10}
          value={feeRange}
          onValueChange={setFeeRange}
          className="mt-2"
        />
        <div className="flex justify-between mt-1">
          <span>${feeRange[0]}</span>
          <span>${feeRange[1]}</span>
        </div>
      </div>

      <div>
        <Label htmlFor="experience-range">Experience (Years)</Label>
        <Slider
          id="experience-range"
          min={0}
          max={30}
          step={1}
          value={experienceRange}
          onValueChange={setExperienceRange}
          className="mt-2"
        />
        <div className="flex justify-between mt-1">
          <span>{experienceRange[0]} years</span>
          <span>{experienceRange[1]} years</span>
        </div>
      </div>
    </div>
  );
}
