
import {
  ArrowUpRight,
  ExternalLink,
  Plane,
  Users,
  Database,
  BarChart3,
  Code2,
} from 'lucide-react';

import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    name: 'AeroFly',
    category: 'Aplicação Web',
    description:
      'Projeto de desenvolvimento de uma aplicação voltada ao segmento de aviação, demonstrando a aplicação de conhecimentos em engenharia de software e desenvolvimento web.',
    url: 'https://aerofly.onrender.com/',
    icon: Plane,
    technologies: ['React', 'TypeScript', 'Desenvolvimento Web'],
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
    label: 'Aviação e Tecnologia',
  },
  {
    id: 2,
    name: 'People Analytics',
    category: 'Sistema de Gestão e Inteligência de Dados',
    description:
      'Plataforma de análise de dados de Recursos Humanos, desenvolvida para organizar informações de colaboradores e apoiar a gestão por meio de indicadores e visualizações.',
    url: 'https://sistemarh-controle.onrender.com/',
    icon: Users,
    technologies: ['React', 'PostgreSQL', 'Drizzle ORM', 'People Analytics'],
    gradient: 'from-indigo-600 via-violet-600 to-purple-800',
    label: 'Gestão de Pessoas e Dados',
  },
];

const FeaturedProjects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-14"
        >
          <span className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-[0.2em] text-sm">
            Portfólio profissional
          </span>

          <h2 className="text-3xl md:text-5xl font-bold mt-4 mb-6 text-gray-900 dark:text-white">
            Projetos em <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              destaque
            </span>
          </h2>

          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            Soluções desenvolvidas para transformar ideias e necessidades
            em aplicações funcionais, conectando tecnologia, processos
            e experiência do usuário.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >

                {/* Project Visual */}
                <div className={`relative h-64 md:h-72 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-10 -top-10 w-72 h-72 border border-white rounded-full" />
                    <div className="absolute -right-4 -top-4 w-60 h-60 border border-white rounded-full" />
                    <div className="absolute -left-20 -bottom-32 w-80 h-80 border border-white rounded-full" />
                  </div>

                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <div className="w-24 h-24 rounded-3xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center mb-5 shadow-xl">
                      <Icon size={48} strokeWidth={1.5} />
                    </div>

                    <span className="text-sm font-medium tracking-widest uppercase text-white/80">
                      {project.label}
                    </span>

                    <h3 className="text-3xl md:text-4xl font-bold mt-2">
                      {project.name}
                    </h3>
                  </div>

                  <div className="absolute top-5 left-5">
                    <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-4 py-2 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Information */}
                <div className="p-7 md:p-8">

                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed min-h-[80px]">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-7">
                    <div className="flex items-center gap-2 mb-4 text-gray-900 dark:text-white font-semibold">
                      <Code2 size={18} className="text-blue-600" />
                      Tecnologias e conceitos
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="text-xs font-medium px-3 py-2 rounded-lg bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-slate-700"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 pt-6 border-t border-gray-100 dark:border-slate-800">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 w-full bg-blue-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-indigo-600/30"
                    >
                      <ExternalLink size={19} />
                      Acessar aplicação
                      <ArrowUpRight size={19} className="ml-auto" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 text-center"
        >
          <p className="text-gray-500 dark:text-gray-400">
            Projetos que representam minha evolução em desenvolvimento,
            análise de sistemas e soluções tecnológicas.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedProjects;
