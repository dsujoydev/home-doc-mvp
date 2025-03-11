'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { UploadButton } from '@/utils/uploadthing';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, Upload } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

// Define the form schema with zod
const formSchema = z.object({
  specialization: z.string().min(1, 'Specialization is required'),
  subspecialization: z.string().optional(),
  licenseNumber: z.string().min(1, 'License number is required'),
  hospital: z.string().min(1, 'Hospital is required'),
  experience: z.coerce.number().min(0, 'Experience must be a positive number'),
  phone: z.string().min(1, 'Phone number is required'),
  gender: z.string().optional(),
  department: z.string().optional(),
  consultationFee: z.coerce.number().min(0, 'Fee must be a positive number'),
  homeVisitFee: z.coerce
    .number()
    .min(0, 'Fee must be a positive number')
    .optional(),
  onlineConsultationFee: z.coerce
    .number()
    .min(0, 'Fee must be a positive number')
    .optional(),
  offersHomeVisits: z.boolean().default(false),
  offersOnlineConsultation: z.boolean().default(false),
  education: z.string().optional(),
  about: z.string().optional(),
  certificateImage: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

// Define the DoctorProfile interface for the props
interface DoctorProfile {
  id?: string;
  user_id?: string;
  name?: string;
  email?: string;
  specialization?: string;
  subspecialization?: string;
  licenseNumber?: string;
  hospital?: string;
  experience?: number;
  phone?: string;
  gender?: string;
  department?: string;
  consultationFee?: number;
  homeVisitFee?: number;
  onlineConsultationFee?: number;
  offersHomeVisits?: boolean;
  offersOnlineConsultation?: boolean;
  education?: string;
  about?: string;
  certificateImage?: string;
  qualifications?: any[];
  availability?: any[];
}

interface EditProfileDialogProps {
  doctorProfile?: DoctorProfile;
}

export function EditProfileDialog({
  doctorProfile = {},
}: EditProfileDialogProps) {
  const [open, setOpen] = useState(false);
  const [certificateImagePreview, setcertificateImagePreview] = useState<
    string | null
  >(doctorProfile?.certificateImage || null);

  // Initialize the form with safe default values
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      specialization: doctorProfile?.specialization || '',
      subspecialization: doctorProfile?.subspecialization || '',
      licenseNumber: doctorProfile?.licenseNumber || '',
      hospital: doctorProfile?.hospital || '',
      experience: doctorProfile?.experience || 0,
      phone: doctorProfile?.phone || '',
      gender: doctorProfile?.gender || '',
      department: doctorProfile?.department || '',
      consultationFee: doctorProfile?.consultationFee || 0,
      homeVisitFee: doctorProfile?.homeVisitFee || 0,
      onlineConsultationFee: doctorProfile?.onlineConsultationFee || 0,
      offersHomeVisits: doctorProfile?.offersHomeVisits || false,
      offersOnlineConsultation:
        doctorProfile?.offersOnlineConsultation || false,
      education: doctorProfile?.education || '',
      about: doctorProfile?.about || '',
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: FormValues) => {
    if (!doctorProfile?.id) {
      console.error('Doctor ID is missing');
      return;
    }

    setIsSubmitting(true);

    try {
      // Create the payload with certificate image if available
      const payload = {
        ...data,
        certificateImage: certificateImagePreview,
      };

      console.log('Submitting data:', payload);

      // Make the PUT request to update the doctor profile
      const response = await fetch(`/api/doctor/${doctorProfile.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Failed to update profile: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Profile updated successfully:', result);

      // Close the dialog after successful update
      setOpen(false);
    } catch (error) {
      console.error('Error updating doctor profile:', error);
      // You could add toast notification here for error feedback
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Pencil className="mr-2 h-4 w-4" />
          Edit Profile
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Doctor Profile</DialogTitle>
          <DialogDescription>
            Update your professional information and credentials.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="professional">Professional</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              {/* Basic Information Tab */}
              <TabsContent value="basic" className="space-y-4 mt-4">
                <div className="flex flex-col items-center mb-6">
                  <div className="relative">
                    <Avatar className="h-24 w-24">
                      <AvatarImage src={certificateImagePreview || ''} />
                      <AvatarFallback>DR</AvatarFallback>
                    </Avatar>
                    <label
                      htmlFor="profile-image"
                      className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-1 cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                      {/* <input
                        id="profile-image"
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={handlecertificateImageChange}
                      /> */}
                    </label>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Click the pencil to update your profile image
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="specialization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Specialization*</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select specialization" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Cardiology">
                              Cardiology
                            </SelectItem>
                            <SelectItem value="Dermatology">
                              Dermatology
                            </SelectItem>
                            <SelectItem value="Neurology">Neurology</SelectItem>
                            <SelectItem value="Orthopedics">
                              Orthopedics
                            </SelectItem>
                            <SelectItem value="Pediatrics">
                              Pediatrics
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subspecialization"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subspecialization</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                            <SelectItem value="Prefer not to say">
                              Prefer not to say
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number*</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="about"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>About</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Tell patients about yourself, your experience, and your approach to care..."
                          className="min-h-[120px]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>

              {/* Professional Tab */}
              <TabsContent value="professional" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="licenseNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>License Number*</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Years of Experience*</FormLabel>
                        <FormControl>
                          <Input type="number" min="0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="hospital"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Hospital/Clinic*</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <FormControl>
                          <Input {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="education"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Education & Qualifications</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="List your degrees, certifications, and other qualifications..."
                          className="min-h-[120px]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="consultationFee"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>In-person Consultation Fee ($)*</FormLabel>
                        <FormControl>
                          <Input type="number" min="0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="offersOnlineConsultation"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>Offer Online Consultations</FormLabel>
                            <FormDescription>
                              Allow patients to book virtual appointments
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>

                  {form.watch('offersOnlineConsultation') && (
                    <FormField
                      control={form.control}
                      name="onlineConsultationFee"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Online Consultation Fee ($)</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="offersHomeVisits"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>Offer Home Visits</FormLabel>
                            <FormDescription>
                              Provide medical services at patients' homes
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>

                  {form.watch('offersHomeVisits') && (
                    <FormField
                      control={form.control}
                      name="homeVisitFee"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Home Visit Fee ($)</FormLabel>
                          <FormControl>
                            <Input type="number" min="0" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                </div>
              </TabsContent>

              {/* Documents Tab */}
              <TabsContent value="documents" className="space-y-4 mt-4">
                <div className="grid gap-4">
                  <div className="border rounded-lg p-4">
                    <FormLabel className="block mb-2">
                      Medical Certificate
                    </FormLabel>
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor="medical-certificate"
                        className="flex items-center gap-2 px-4 py-2 border rounded-md cursor-pointer hover:bg-muted"
                      >
                        <Upload className="h-4 w-4" />
                        {/* <span>Upload Certificate</span>
                        <input
                          id="medical-certificate"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="sr-only"
                          onChange={handlecertificateImageChange}
                        /> */}
                        <UploadButton
                          endpoint="imageUploader"
                          onClientUploadComplete={(res) => {
                            // Do something with the response
                            console.log('Files: ', res);
                            setcertificateImagePreview(res[0]?.ufsUrl);
                            alert('Upload Completed');
                          }}
                          onUploadError={(error: Error) => {
                            // Do something with the error.
                            alert(`ERROR! ${error.message}`);
                          }}
                        />
                      </label>
                      {/* {certificateImagePreview && (
                        <Image
                          src={certificateImagePreview}
                          alt="certificate"
                        />
                      )} */}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Upload your medical license or certification (PDF, JPG,
                      PNG)
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
