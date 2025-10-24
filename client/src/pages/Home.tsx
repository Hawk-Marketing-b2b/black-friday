import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2, MessageSquare, Brain, BarChart3, Zap, Users, Star, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay },
  }),
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay },
  }),
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: (delay = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, delay },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, delay },
  }),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

interface CountdownState {
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown = () => {
  const [countdown, setCountdown] = useState<CountdownState>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);

      const diff = endOfDay.getTime() - now.getTime();
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setCountdown({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-6 justify-center items-center">
      <div className="text-center">
        <div className="text-5xl font-bold text-lime-400">
          {String(countdown.hours).padStart(2, "0")}
        </div>
        <div className="text-xs text-gray-500 mt-2">Horas</div>
      </div>
      <div className="text-3xl font-light text-gray-600">:</div>
      <div className="text-center">
        <div className="text-5xl font-bold text-lime-400">
          {String(countdown.minutes).padStart(2, "0")}
        </div>
        <div className="text-xs text-gray-500 mt-2">Minutos</div>
      </div>
      <div className="text-3xl font-light text-gray-600">:</div>
      <div className="text-center">
        <div className="text-5xl font-bold text-lime-400">
          {String(countdown.seconds).padStart(2, "0")}
        </div>
        <div className="text-xs text-gray-500 mt-2">Segundos</div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img src="/logo.png" alt="AtendeBot" className="h-10 w-auto" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button
              onClick={() => window.location.href = 'https://atende.bot/checkout'}
              className="bg-lime-400 text-black hover:bg-lime-300 font-semibold"
            >
              Começar agora
            </Button>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-4 relative overflow-hidden">
        {/* Gradient Blur Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-lime-400/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-1/4 w-80 h-80 bg-green-400/15 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute -top-20 right-1/3 w-72 h-72 bg-lime-500/10 rounded-full blur-3xl opacity-25 animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Badge */}
          <motion.div
            custom={0}
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="inline-block mb-8 px-4 py-2 rounded-full bg-gray-900 border border-gray-800 text-gray-400 text-sm"
          >
            ✨ Oferta exclusiva por 24h
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            custom={0.1}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="font-bold mb-6 leading-tight"
          >
            Quanto te custa perder uma venda?
          </motion.h1>

          {/* Subheading */}
          <motion.p
            custom={0.2}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Enquanto seu concorrente está fazendo um atendimento incrivelmente rápido e
            eficaz, você continua perdendo clientes, tempo e dinheiro.
          </motion.p>

          {/* Countdown */}
          <motion.div
            custom={0.3}
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="mb-16"
          >
            <Countdown />
          </motion.div>

          {/* CTA Button */}
          <motion.div
            custom={0.4}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
          >
            <Button
              onClick={() => window.location.href = 'https://atende.bot/checkout'}
              className="bg-lime-400 text-black hover:bg-lime-300 text-lg px-8 py-6 rounded-lg font-bold group"
            >
              Quero o AtendeBot com desconto
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-16 px-4 border-t border-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              {
                title: "Setup",
                original: "R$ 1.599,00",
                final: "Grátis",
                highlight: true,
              },
              {
                title: "Plano Scale",
                original: "R$ 497,00",
                final: "R$ 397,00/mês",
                highlight: false,
              },
            ].map((offer, idx) => (
              <motion.div
                key={idx}
                custom={idx * 0.1}
                variants={slideInLeft}
                className={`p-8 rounded-xl border transition-all ${
                  offer.highlight
                    ? "bg-gradient-to-br from-lime-400/10 to-lime-400/5 border-lime-400/30 hover:border-lime-400/50"
                    : "bg-gray-900/50 border-gray-800 hover:border-gray-700"
                }`}
              >
                <div className="text-sm text-gray-500 mb-3">{offer.title}</div>
                <div className="line-through text-gray-600 text-sm mb-2">
                  {offer.original}
                </div>
                <div className="text-4xl font-bold text-lime-400 mb-4">
                  {offer.final}
                </div>
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lime-400" />
                    Acesso à Plataforma Alavanca.ai
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lime-400" />
                    Suporte Premium via WhatsApp
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-bold mb-6">
              Seu cliente não vai esperar
            </h2>
            <p className="text-xl text-gray-400">
              Se ele espera pra ser atendido… alguém já está vendendo pra ele.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              { number: "78%", text: "dos clientes compram de quem responde primeiro" },
              { number: "90%", text: "mais chances de fechar em até 5 minutos" },
              { number: "7x", text: "vendas futuras perdidas por cliente insatisfeito" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                custom={idx * 0.1}
                variants={scaleIn}
                className="p-8 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-lime-400/30 transition-colors"
              >
                <div className="text-5xl font-bold text-lime-400 mb-3">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.text}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 border-t border-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <p className="text-sm text-gray-500 mb-3">Solução completa</p>
            <h2 className="font-bold mb-6">
              Não estamos vendendo só mais um software
            </h2>
            <p className="text-xl text-lime-400 font-semibold">
              Estamos vendendo uma solução completa e real
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: MessageSquare,
                title: "Atendimento multicanal",
                desc: "Tudo no mesmo painel, sem complicação",
              },
              {
                icon: Brain,
                title: "Agentes com I.A.",
                desc: "Aprendem seu tom de voz e qualificam leads",
              },
              {
                icon: BarChart3,
                title: "CRM integrado",
                desc: "Tudo conectado até o fechamento da venda",
              },
              {
                icon: Zap,
                title: "Automação total",
                desc: "Fluxos que vendem fora do horário comercial",
              },
              {
                icon: Users,
                title: "Suporte humano real",
                desc: "Sem ticket, sem fila",
              },
              {
                icon: Star,
                title: "E muito mais",
                desc: "Descubra todos os recursos ao se cadastrar",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  custom={idx * 0.05}
                  variants={slideInLeft}
                  className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-lime-400/30 transition-colors group"
                >
                  <Icon className="w-10 h-10 text-lime-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Cost Comparison */}
      <section className="py-24 px-4 border-t border-gray-900">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-bold mb-6">
              R$ 397/mês parece caro?
            </h2>
            <p className="text-xl text-gray-400">
              Deixa eu te mostrar o que realmente custa caro
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="space-y-4"
          >
            {[
              {
                situation: "1 lead perdido por demora",
                cost: "R$ 200 em mídia",
                impact: "Prejuízo diário",
              },
              {
                situation: "3 atendimentos não respondidos",
                cost: "R$ 600/mês",
                impact: "Clientes indo pro concorrente",
              },
              {
                situation: "Atendimento 24/7 com I.A.",
                cost: "R$ 13/dia",
                impact: "Zero perda de vendas",
                highlight: true,
              },
            ].map((row, idx) => (
              <motion.div
                key={idx}
                custom={idx * 0.1}
                variants={slideInLeft}
                className={`p-6 rounded-xl border ${
                  row.highlight
                    ? "bg-gradient-to-r from-lime-400/10 to-lime-400/5 border-lime-400/30"
                    : "bg-gray-900/50 border-gray-800"
                }`}
              >
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Situação</div>
                    <div className="font-semibold">{row.situation}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Custo</div>
                    <div
                      className={
                        row.highlight ? "font-bold text-lime-400" : "font-semibold"
                      }
                    >
                      {row.cost}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Impacto</div>
                    <div className="font-semibold">{row.impact}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 border-t border-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-bold">Resultados reais</h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              {
                name: "Juliana",
                role: "Gestora de Marketing",
                quote:
                  "Hoje 80% dos nossos atendimentos são automáticos e humanizados. Nosso faturamento aumentou e o time ficou mais leve.",
              },
              {
                name: "Luciano",
                role: "Gestor Comercial",
                quote:
                  "Reduzimos de 1 hora pra menos de 3 minutos o tempo de resposta. O AtendeBot virou nosso melhor funcionário.",
              },
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                custom={idx * 0.1}
                variants={slideInLeft}
                className="p-8 bg-gray-900/50 border border-gray-800 rounded-xl"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-lime-400 text-lime-400"
                    />
                  ))}
                </div>
                <p className="text-lg text-gray-300 mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 border-t border-gray-900">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div
              custom={0}
              variants={fadeIn}
              className="inline-block mb-8 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
            >
              🔥 Última chance - oferta expira em breve
            </motion.div>

            <motion.h2
              custom={0.1}
              variants={fadeInUp}
              className="font-bold mb-6"
            >
              Não perca mais nenhuma venda
            </motion.h2>

            <motion.p
              custom={0.2}
              variants={fadeInUp}
              className="text-xl text-gray-400 mb-12"
            >
              Comece agora por menos de R$ 13/dia
            </motion.p>

            <motion.div
              custom={0.3}
              variants={scaleIn}
              className="bg-gray-900/50 p-12 rounded-xl border border-gray-800 mb-8"
            >
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <motion.div custom={0.35} variants={slideInLeft}>
                  <div className="text-sm text-gray-500 mb-2">Setup</div>
                  <div className="line-through text-gray-600 mb-2">R$ 1.599,00</div>
                  <div className="text-4xl font-bold text-lime-400">Grátis</div>
                </motion.div>
                <motion.div custom={0.4} variants={slideInRight}>
                  <div className="text-sm text-gray-500 mb-2">Plano Scale</div>
                  <div className="line-through text-gray-600 mb-2">R$ 497,00</div>
                  <div className="text-4xl font-bold text-lime-400">
                    R$ 397,00/mês
                  </div>
                </motion.div>
              </div>

              <div className="border-t border-gray-800 pt-8">
                <motion.div
                  variants={containerVariants}
                  className="space-y-3 text-left"
                >
                  {[
                    "Acesso completo à plataforma Alavanca.ai",
                    "Suporte Premium via WhatsApp",
                    "Atendimento 24/7 automatizado",
                    "CRM e automação completos",
                  ].map((benefit, idx) => (
                    <motion.div
                      key={idx}
                      custom={idx * 0.05}
                      variants={slideInLeft}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <CheckCircle2 className="w-5 h-5 text-lime-400 flex-shrink-0" />
                      {benefit}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            <motion.div custom={0.45} variants={fadeInUp}>
              <Button
                onClick={() => window.location.href = 'https://atende.bot/checkout'}
                className="bg-lime-400 text-black hover:bg-lime-300 text-lg px-8 py-6 rounded-lg font-bold w-full md:w-auto group"
              >
                Quero meu AtendeBot agora
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>

            <motion.p
              custom={0.5}
              variants={fadeIn}
              className="text-gray-500 text-sm mt-6"
            >
              💳 Pagamento seguro • ⚡ Ativação imediata • 🔒 Garantia de satisfação
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-900 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-600 text-sm">
          <p className="mb-4">© 2024 AtendeBot. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-gray-400 transition">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-gray-400 transition">
              Contato
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

