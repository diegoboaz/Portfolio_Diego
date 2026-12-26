
import {
  Lightbulb,
  Database,
  Workflow,
  Settings,
  Code2
} from 'lucide-react';
import { motion } from 'framer-motion';

const insights = [
  {
    icon: <Workflow size={24} />,
    title: "Sistemas Orientados ao Negócio",
    description:
      "Um sistema eficiente começa pelo entendimento do negócio. Levantar requisitos, compreender processos e traduzir necessidades em soluções tecnológicas é essencial para gerar valor às organizações."
  },
  {
    icon: <Database size={24} />,
    title: "Dados como Base para Decisões",
    description:
      "A qualidade das informações influencia diretamente os resultados de uma empresa. SQL, bancos de dados e ferramentas de análise permitem transformar dados operacionais em informações relevantes para a gestão."
  },
  {
    icon: <Settings size={24} />,
    title: "Integração e Sustentação",
    description:
      "A tecnologia precisa funcionar de forma integrada e contínua. A sustentação de aplicações, a identificação de falhas e a integração entre sistemas são fundamentais para manter a eficiência operacional."
  },
  {
    icon: <Code2 size={24} />,
    title: "Desenvolvimento de Soluções",
    description:
      "A experiência com desenvolvimento de aplicações e sistemas ERP ampliou minha compreensão sobre regras de negócio, arquitetura, bancos de dados e construção de soluções alinhadas às necessidades dos usuários."
  }
];

const Insights = () => {
  return (
    <section
      id="insights"
      className="py-20 bg-slate-900 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 relative">

        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]"></div>

        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px]"></div>

        <div className="text-center mb-16 relative z-10">
          <span className="text-blue-400 text-sm font-bold uppercase tracking-widest">
            Conhecimento e experiência
          </span>

          <h2 className="text-3xl lg:text-4xl font-bold mt-3 mb-4">
            Minha Visão sobre Sistemas e Tecnologia
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto">
            Reflexões construídas a partir da minha experiência com
            análise, desenvolvimento, implantação e sustentação de
            soluções tecnológicas em diferentes ambientes de negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all duration-500 group"
            >
              <div className="text-blue-400 mb-6 bg-blue-500/10 w-fit p-4 rounded-2xl group-hover:scale-110 transition-transform">
                {insight.icon}
              </div>

              <h3 className="text-xl font-bold mb-4 text-white">
                {insight.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed">
                {insight.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-3xl bg-gradient-to-r from-blue-600/10 to-transparent border border-blue-500/20 max-w-4xl mx-auto text-center">
          <p className="text-blue-200 italic text-lg leading-relaxed">
            "A tecnologia gera seu verdadeiro valor quando conecta
            pessoas, processos e sistemas para resolver problemas reais
            e produzir resultados consistentes."
          </p>

          <span className="block mt-4 text-slate-400 text-sm font-medium">
            Diego Boaz | Analista de Sistemas
          </span>
        </div>

      </div>
    </section>
  );
};

export default Insights;
