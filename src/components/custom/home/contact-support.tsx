import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Facebook,
  HelpCircle,
  Instagram,
  MessageCircle,
  Phone,
  PhoneIcon as WhatsApp,
} from 'lucide-react';
import Link from 'next/link';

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
        "We currently provide healthcare services in Dhaka. We're continuously expanding our coverage to more areas.",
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-stretch">
          <div className="flex flex-col h-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-lg flex flex-col h-full">
                <div className="flex flex-col items-center text-center flex-grow">
                  <Phone className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Call Us</h3>
                  <p className="text-gray-600 mb-4">24/7 Helpline Available</p>
                </div>
                <div className="mt-auto flex justify-center">
                  <Button className="bg-blue-600 hover:bg-blue-700 h-10 w-full max-w-[200px] truncate">
                    <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="truncate">+880 1619700226</span>
                  </Button>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg flex flex-col h-full">
                <div className="flex flex-col items-center text-center flex-grow">
                  <WhatsApp className="h-10 w-10 text-green-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
                  <p className="text-gray-600 mb-4">
                    Chat with our support team
                  </p>
                </div>
                <div className="mt-auto flex justify-center">
                  <Link
                    href="https://wa.me/message/KVC2ICEERTRBL1"
                    target="_blank"
                  >
                    <Button className="bg-green-600 hover:bg-green-700 h-10 w-full max-w-[200px]">
                      <WhatsApp className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate">Home Doc</span>
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg flex flex-col h-full">
                <div className="flex flex-col items-center text-center flex-grow">
                  <MessageCircle className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Messenger</h3>
                  <p className="text-gray-600 mb-4">Connect on Facebook</p>
                </div>
                <div className="mt-auto flex justify-center">
                  <Link href="https://m.me/533322823207733" target="_blank">
                    <Button className="bg-[#0084FF] hover:bg-[#0077E6] h-10 w-full max-w-[200px]">
                      <MessageCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="truncate">Messenger</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg flex-grow">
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

          <div className="bg-gray-50 p-8 rounded-lg h-full flex flex-col">
            <h3 className="text-xl font-bold mb-6">Send Us a Message</h3>
            <form className="space-y-4 flex-grow">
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

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-lg font-medium mb-4">Connect With Us</h4>
              <div className="flex items-center space-x-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61573136653022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
                >
                  <Facebook className="h-6 w-6 mr-2" />
                  <span>Facebook Page</span>
                </a>
                <a
                  href="https://instagram.com/homedoc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-gray-700 hover:text-pink-600 transition-colors"
                >
                  <Instagram className="h-6 w-6 mr-2" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
