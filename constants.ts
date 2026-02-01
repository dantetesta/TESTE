import { Stethoscope, Syringe, HeartPulse, Microscope, Scissors, Dog } from 'lucide-react';

export const WHATSAPP_NUMBER = "5511999999999"; // Exemplo
export const WHATSAPP_MESSAGE = "Olá Dr. Dante, gostaria de agendar uma consulta para meu pet!";

export const NAV_LINKS = [
  { name: 'Início', href: '#home' },
  { name: 'Sobre', href: '#about' },
  { name: 'Serviços', href: '#services' },
  { name: 'Contato', href: '#contact' },
];

export const SERVICES = [
  {
    title: "Consultas Clínicas",
    description: "Atendimento completo e humanizado para diagnóstico e tratamento do seu pet.",
    icon: Stethoscope
  },
  {
    title: "Vacinação",
    description: "Protocolos vacinais atualizados para garantir a imunidade do seu melhor amigo.",
    icon: Syringe
  },
  {
    title: "Cirurgias Gerais",
    description: "Centro cirúrgico equipado para procedimentos seguros e monitorados.",
    icon: Scissors
  },
  {
    title: "Exames Laboratoriais",
    description: "Coleta e análise rápida para diagnósticos precisos.",
    icon: Microscope
  },
  {
    title: "Cardiologia",
    description: "Cuidado especializado para o coração do seu animalzinho.",
    icon: HeartPulse
  },
  {
    title: "Acompanhamento",
    description: "Monitoramento contínuo para filhotes e animais idosos.",
    icon: Dog
  }
];