import { motion } from 'motion/react';
import { Github, ExternalLink, Server, Globe, TerminalSquare } from 'lucide-react';
import { Project } from '../types';

export function Projects() {
  const projects: Project[] = [
    {
      title: "AWS EC2 Instance Deployment",
      description: "Provisioned and configured a scalable EC2 instance architecture. Implemented security groups, SSH access, and deployed a sample application demonstrating high availability.",
      tech: ["AWS EC2", "Security Groups", "Linux", "SSH"],
      icon: <Server className="w-8 h-8 text-orange-500" />,
    },
    {
      title: "AWS S3 Static Website Hosting",
      description: "Deployed a static portfolio website using Amazon S3. Configured bucket policies for public read access and utilized Route 53 for custom domain routing.",
      tech: ["AWS S3", "IAM", "Route 53", "HTML/CSS"],
      icon: <Globe className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Linux Administration Lab",
      description: "Set up a comprehensive Linux environment simulating a corporate server. Managed user permissions, set up cron jobs for backups, and configured basic firewall rules using iptables.",
      tech: ["Linux", "Bash", "Cron", "Security"],
      icon: <TerminalSquare className="w-8 h-8 text-green-500" />,
      githubUrl: "https://github.com/viviancheruiyot260-sys/lets-learn-linux-1"
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 sm:px-12 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
            >
              <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl inline-block w-max group-hover:scale-110 transition-transform duration-300">
                {project.icon}
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="space-y-6 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-semibold px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                
                {(project.githubUrl || project.liveUrl) && (
                  <div className="flex gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
