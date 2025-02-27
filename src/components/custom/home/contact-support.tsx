import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { HelpCircle, MessageSquare, Phone } from 'lucide-react';

export default function ContactSupport() {
  const faqs = [
    {
      question: 'How do I book a doctor for home visit?',
      answer:
        "You can book a doctor for a home visit by using our search and appointment booking section on the homepage. Select 'Home Visit' as the consultation type, choose your preferred doctor, date, and time, and confirm your booking.",
    },
    {
      question: 'What areas do you provide service in?',
      answer:
        "We currently provide healthcare services in major districts including Dhaka, Chittagong, Sylhet, Rajshahi, and Khulna. We're continuously expanding our coverage to more areas.",
    },
    {
      question: 'How much does a doctor home visit cost?',
      answer:
        "The cost of a doctor home visit varies depending on the doctor's specialization and experience. General physician visits typically range from ₹1000-2000, while specialist visits may cost between ₹2000-5000. You can see the exact fee before confirming your booking.",
    },
    {
      question: 'Can I get a prescription after online consultation?',
      answer:
        'Yes, after your online consultation, the doctor will provide a digital prescription that you can download and print. The prescription will be available in your account and also sent to your email.',
    },
    {
      question: 'How do I cancel or reschedule an appointment?',
      answer:
        "You can cancel or reschedule an appointment through your account dashboard. Go to 'My Appointments', select the appointment you wish to modify, and choose 'Reschedule' or 'Cancel'. Please note that cancellations made less than 4 hours before the appointment may incur a fee.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Contact & Support
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're here to help with any questions about our healthcare services
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-lg flex flex-col items-center text-center">
                <Phone className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">Call Us</h3>
                <p className="text-gray-600 mb-4">24/7 Helpline Available</p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  +880 1234-567890
                </Button>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg flex flex-col items-center text-center">
                <MessageSquare className="h-10 w-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                <p className="text-gray-600 mb-4">Chat with our support team</p>
                <Button className="bg-green-600 hover:bg-green-700">
                  WhatsApp Support
                </Button>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <HelpCircle className="h-6 w-6 mr-2 text-blue-600" />
                Frequently Asked Questions
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={faq.question} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-medium">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-6">Send Us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Full Name
                  </label>
                  <Input id="name" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">
                  Phone Number
                </label>
                <Input id="phone" placeholder="Enter your phone number" />
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <Input id="subject" placeholder="What is this regarding?" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Type your message here"
                  rows={4}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
