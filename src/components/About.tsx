import { motion } from 'motion/react';
import { Cloud, Server, Shield, Terminal } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: <Cloud className="w-6 h-6 text-orange-500" />,
      title: "Cloud Computing Mentorship",
      description: "Currently participating in an intensive 3-month mentorship program focusing on cloud computing fundamentals, Linux administration, and core AWS services."
    },
    {
      icon: <Server className="w-6 h-6 text-blue-500" />,
      title: "Infrastructure",
      description: "Passionate about designing and deploying resilient architectures."
    },
    {
      icon: <Shield className="w-6 h-6 text-green-500" />,
      title: "Security & IAM",
      description: "Committed to building secure cloud environments following the principle of least privilege."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 sm:px-12 bg-white dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            <p>
              Hi, I'm Vivian! I am a passionate Junior Cloud Computing Engineer with a strong foundation in modern cloud infrastructure, primarily focused on Amazon Web Services (AWS).
            </p>
            <p>
              My journey into the cloud is being accelerated by a rigorous <strong>3-month cloud computing mentorship program</strong>, where I am gaining hands-on experience in the <strong>fundamentals of cloud computing, Linux administration, and core AWS services</strong>. I thrive on solving complex infrastructure challenges and am constantly expanding my knowledge of cloud-native technologies.
            </p>
            <p>
              Beyond the console, I enjoy writing infrastructure as code and learning how to build highly available systems. I'm eager to bring my enthusiasm and growing skill set to a forward-thinking cloud engineering team.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex items-start gap-4"
              >
                <div className="p-3 bg-white dark:bg-slate-900 rounded-lg shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
