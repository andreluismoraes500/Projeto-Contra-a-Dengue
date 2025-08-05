import { useState } from "react";
import { motion } from "framer-motion";
import {
  Droplet,
  Sun,
  Zap,
  Search,
  User,
  Droplets,
  HeartPulse,
  ShieldCheck,
  Bug,
  Egg,
  FlaskConical,
  CircleDot,
} from "lucide-react";

// Define as cores e o layout principal
const App = () => {
  const [score, setScore] = useState(0);
  const [today] = useState(new Date());
  const [message, setMessage] = useState(
    "Clique nos itens que podem ser criadouros do mosquito!"
  );

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const floatingMosquitoVariants: any = {
    animate: {
      y: ["-5px", "5px", "-5px"],
      x: ["-5px", "5px", "-5px"],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const floatingLeafVariants: any = {
    animate: {
      y: ["-3px", "3px", "-3px"],
      x: ["-3px", "3px", "-3px"],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const AnimatedIcon = ({ icon: Icon, text }: any) => (
    <motion.div
      className="flex flex-col items-center p-4 text-center"
      whileHover={{ scale: 1.1 }}
      variants={itemVariants}
    >
      <Icon className="w-12 h-12 text-blue-500 mb-2" />
      <span className="font-semibold text-gray-700">{text}</span>
    </motion.div>
  );

  const PreventionCard = ({ icon: Icon, title, description }: any) => (
    <motion.div
      className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center max-w-sm"
      variants={itemVariants}
      whileHover={{ scale: 1.05 }}
    >
      <div className="bg-green-100 p-4 rounded-full mb-4">
        <Icon className="w-10 h-10 text-green-600" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );

  const LifecycleStage = ({ icon: Icon, title, description }: any) => (
    <motion.div
      className="flex flex-col items-center text-center"
      variants={itemVariants}
    >
      <Icon className="w-16 h-16 text-teal-600 mb-4" />
      <h4 className="text-lg font-bold text-gray-800 mb-1">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </motion.div>
  );

  const gameItems = [
    {
      id: 1,
      icon: Droplet,
      name: "Vaso de Planta com Água",
      isBreedingGround: true,
    },
    { id: 2, icon: Sun, name: "Pneu Limpo", isBreedingGround: false },
    { id: 3, icon: Egg, name: "Calha Entupida", isBreedingGround: true },
    {
      id: 4,
      icon: ShieldCheck,
      name: "Garrafa Fechada",
      isBreedingGround: false,
    },
    { id: 5, icon: Bug, name: "Caixa d'Água Aberta", isBreedingGround: true },
    {
      id: 6,
      icon: FlaskConical,
      name: "Piscina Limpa",
      isBreedingGround: false,
    },
  ];

  const handleItemClick = (item: any) => {
    if (item.isBreedingGround) {
      setScore(score + 1);
      setMessage("Parabéns! Você encontrou um criadouro!");
    } else {
      setMessage("Ops! Esse local está seguro.");
    }
  };

  const handleResetGame = () => {
    setScore(0);
    setMessage("Clique nos itens que podem ser criadouros do mosquito!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 font-sans text-gray-800 relative overflow-hidden">
      {/* Background elements for a playful feel */}
      <motion.div
        className="absolute top-10 left-10 w-16 h-16 bg-blue-200 rounded-full opacity-40 z-0"
        animate={{ scale: [1, 1.2, 1], y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-12 h-12 bg-green-200 rounded-full opacity-40 z-0"
        animate={{ scale: [1, 0.8, 1], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4"
        variants={floatingLeafVariants}
        animate="animate"
      >
        <Droplet className="w-16 h-16 text-blue-300 opacity-60" />
      </motion.div>
      <motion.div
        className="absolute bottom-1/4 right-1/4"
        variants={floatingMosquitoVariants}
        animate="animate"
      >
        <svg
          className="w-12 h-12 fill-current text-gray-500"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path d="M12 2a10 10 0 0 0-8.87 5.17l-.06.12a.5.5 0 0 0 .11.56L3.92 8a.5.5 0 0 0 .58.11l.12-.06a8 8 0 0 1 7.21-4.22c4.42 0 8 3.58 8 8s-3.58 8-8 8a7.9 7.9 0 0 1-5.11-1.92l-.12-.06a.5.5 0 0 0-.58.11l-.74.74a.5.5 0 0 0-.11.56l.06.12A10 10 0 0 0 12 22a10 10 0 0 0 0-20zM7 11c0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3-3 1.34-3 3zm7 0c0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3-3 1.34-3 3z" />
          <circle cx="10" cy="11" r="1.5" />
          <circle cx="17" cy="11" r="1.5" />
        </svg>
      </motion.div>

      {/* Main content */}
      <motion.header
        className="container mx-auto px-4 py-8 text-center"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-600 mb-2">
          Dengue Zero!
        </h1>
        <p className="text-lg sm:text-xl text-gray-600">
          Vamos combater o mosquito juntos. Proteja você e sua família.
        </p>
      </motion.header>

      <motion.main
        className="container mx-auto px-4 py-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <section className="mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8"
            variants={itemVariants}
          >
            Ações de Prevenção
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            <PreventionCard
              icon={Droplet}
              title="Não deixe água parada"
              description="Verifique vasos de plantas, garrafas e pneus. Qualquer acúmulo de água é um criadouro em potencial."
            />
            <PreventionCard
              icon={Sun}
              title="Mantenha a casa limpa"
              description="Sempre limpe calhas e jogue o lixo em sacos fechados. A limpeza é a sua melhor aliada."
            />
            <PreventionCard
              icon={ShieldCheck}
              title="Use repelente"
              description="Em locais com incidência de mosquitos, o uso de repelentes e telas nas janelas é fundamental para a proteção."
            />
          </div>
        </section>

        <section className="mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8"
            variants={itemVariants}
          >
            Ciclo de Vida do Mosquito
          </motion.h2>
          <div className="flex flex-col md:flex-row justify-center gap-12 text-center">
            <LifecycleStage
              icon={Egg}
              title="Ovo"
              description="Posto em recipientes com água limpa e parada."
            />
            <LifecycleStage
              icon={Droplet}
              title="Larva"
              description="Desenvolve-se na água, alimentando-se de micro-organismos."
            />
            <LifecycleStage
              icon={CircleDot}
              title="Pupa"
              description="Fase de transição, onde o mosquito se forma."
            />
            <LifecycleStage
              icon={Bug}
              title="Adulto"
              description="Mosquito pronto para voar e se reproduzir."
            />
          </div>
        </section>

        <section className="mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8"
            variants={itemVariants}
          >
            Jogo Interativo: Encontre o Criadouro!
          </motion.h2>
          <motion.div variants={itemVariants} className="text-center mb-6">
            <p className="text-lg text-gray-700 font-medium">
              Sua pontuação:{" "}
              <span className="font-bold text-green-600">{score}</span>
            </p>
            <p className="text-md text-gray-600">{message}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {gameItems.map((item) => (
              <motion.div
                key={item.id}
                className="bg-white p-6 rounded-3xl shadow-lg flex flex-col items-center text-center cursor-pointer max-w-xs"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                variants={itemVariants}
                onClick={() => handleItemClick(item)}
              >
                <item.icon className="w-16 h-16 text-gray-500 mb-4 min-w-md" />
                <span className="font-semibold text-gray-700">{item.name}</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <motion.button
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleResetGame}
            >
              Jogar Novamente
            </motion.button>
          </div>
        </section>

        <section className="mb-16">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-8"
            variants={itemVariants}
          >
            Sintomas da Dengue
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-6">
            <AnimatedIcon icon={Zap} text="Febre alta repentina" />
            <AnimatedIcon
              icon={HeartPulse}
              text="Dores musculares e nas articulações"
            />
            <AnimatedIcon icon={User} text="Dor de cabeça e atrás dos olhos" />
            <AnimatedIcon icon={Droplets} text="Náuseas e vômitos" />
            <AnimatedIcon icon={Search} text="Manchas vermelhas na pele" />
          </div>
          <motion.p
            className="text-center text-gray-600 mt-8 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Atenção: Ao apresentar qualquer um desses sintomas, procure uma
            unidade de saúde imediatamente. O diagnóstico e tratamento precoces
            são cruciais.
          </motion.p>
        </section>
      </motion.main>

      <motion.footer
        className="py-8 text-center text-gray-500"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <p>
          &copy; {today.getFullYear()}. Projeto de conscientização sobre a
          dengue. Cuide-se!
        </p>
      </motion.footer>
    </div>
  );
};

export default App;
