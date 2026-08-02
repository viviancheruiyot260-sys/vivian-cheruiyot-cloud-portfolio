import { motion } from 'motion/react';
import { Download, FileText, Mail, MapPin } from 'lucide-react';

export function Resume() {
  return (
    <section id="resume" className="py-24 px-6 sm:px-12 relative overflow-hidden bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">My Resume</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-700 overflow-hidden">
          {/* Header */}
          <div className="p-8 sm:p-12 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">Vivian Cheruiyot</h1>
                <p className="text-lg text-blue-600 dark:text-orange-400 font-medium mb-4">Junior Cloud Computing Engineer</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" /> viviancheruiyot260@gmail.com</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Eldoret, Kenya</span>
                </div>
              </div>
              <a
                href="/Vivian_Cheruiyot_CV.txt"
                download="Vivian_Cheruiyot_CV.txt"
                className="shrink-0 flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 text-white rounded-lg font-medium transition-colors"
              >
                <Download className="w-4 h-4" />
                Download TXT
              </a>
            </div>
          </div>
          
          {/* Body */}
          <div className="p-8 sm:p-12 space-y-12">
            
            <section>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                Professional Summary
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Passionate Junior Cloud Computing Engineer with a strong foundation in modern cloud infrastructure, primarily focused on Amazon Web Services (AWS). Currently participating in an intensive 3-month cloud computing mentorship program focusing on cloud computing fundamentals, Linux administration, and core AWS services.
              </p>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                Experience & Education
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-1">
                    <h4 className="font-bold text-slate-900 dark:text-white">Cloud Computing Mentorship</h4>
                    <span className="text-sm font-medium text-orange-500">Present</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Currently enrolled in an intensive mentorship program. Gaining practical experience in the fundamentals of cloud computing, Linux administration, and deploying scalable AWS architectures.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                Projects
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">AWS EC2 Instance Deployment</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Provisioned and configured a scalable EC2 instance architecture. Implemented security groups, SSH access, and deployed a sample application demonstrating high availability.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">AWS S3 Static Website Hosting</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Deployed a static portfolio website using Amazon S3. Configured bucket policies for public read access and utilized Route 53 for custom domain routing.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-1">Linux Administration Lab</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Set up a comprehensive Linux environment simulating a corporate server. Managed user permissions, set up cron jobs for backups, and configured basic firewall rules using iptables.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {["AWS", "EC2", "S3", "IAM", "CloudFormation", "Linux Administration", "Git", "GitHub", "Bash Scripting", "HTML5", "CSS3", "JavaScript"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600 dark:text-orange-400" />
                Certifications
              </h3>
              <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                <li><span className="font-medium text-slate-900 dark:text-slate-300">Cloud Essentials Knowledge Badge Assessment</span> &ndash; AWS Training and Certification (<a href="https://www.credly.com/badges/a49a5a0d-a7a9-4bca-b273-9c4f1c1fd024" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">View Badge</a>)</li>
              </ul>
            </section>

          </div>
        </div>
      </div>
    </section>
  );
}
