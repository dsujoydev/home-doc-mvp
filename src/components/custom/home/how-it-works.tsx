import { CalendarCheck, ClipboardList, Home } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Choose a Service',
      description:
        'Select from doctor consultations, nursing care, or health checkups',
      icon: <ClipboardList className="h-12 w-12 text-white" />,
    },
    {
      number: 2,
      title: 'Book an Appointment',
      description: 'Select your preferred date, time, and location',
      icon: <CalendarCheck className="h-12 w-12 text-white" />,
    },
    {
      number: 3,
      title: 'Get Healthcare',
      description: 'Receive quality healthcare at home or online',
      icon: <Home className="h-12 w-12 text-white" />,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Getting healthcare has never been easier with our simple 3-step
            process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.title}
              className="flex flex-col items-center text-center"
            >
              <div className="bg-blue-800 rounded-full p-6 mb-6 relative">
                {step.icon}
                <div className="absolute -top-2 -right-2 bg-white text-blue-700 rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  {step.number}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="opacity-90">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
