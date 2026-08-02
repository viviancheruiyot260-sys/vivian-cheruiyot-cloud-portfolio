import { motion } from 'motion/react';
import { Calendar, GraduationCap, Briefcase, BookOpen } from 'lucide-react';

export function CloudJourney() {
  const events = [
    {
      year: "Present",
      title: "Junior Cloud Computing Engineer",
      description: "Actively building cloud projects, expanding knowledge in AWS architecture, and seeking full-time opportunities.",
      icon: <Briefcase className="w-5 h-5" />
    },
    {
      year: "Present",
      title: "3-Month Cloud Computing Mentorship",
      description: "Currently enrolled in an intensive mentorship program. Gaining practical experience in the fundamentals of cloud computing, Linux administration, and deploying scalable AWS architectures.",
      icon: <GraduationCap className="w-5 h-5" />
    }
  ];

  return (
    <section id="journey" className="py-24 px-6 sm:px-12 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">My Cloud Journey</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
          {events.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-slate-900 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-md z-10">
                {event.icon}
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-2 text-sm font-bold text-orange-500">
                  <Calendar className="w-4 h-4" />
                  {event.year}
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{event.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
