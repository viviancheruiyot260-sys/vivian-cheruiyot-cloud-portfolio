import { motion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';

export function Certifications() {
  const certs = [
    {
      title: "Cloud Essentials Knowledge Badge Assessment",
      issuer: "AWS Training and Certification",
      date: "",
      url: "https://www.credly.com/badges/a49a5a0d-a7a9-4bca-b273-9c4f1c1fd024"
    }
  ];

  return (
    <section id="certifications" className="py-24 px-6 sm:px-12 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex justify-center">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-start gap-4 hover:border-orange-500 dark:hover:border-orange-500 transition-colors w-full max-w-xl"
            >
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 text-orange-500 rounded-full shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">{cert.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{cert.issuer}</p>
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
                  View Credential <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
