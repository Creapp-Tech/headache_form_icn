import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, AlertCircle, Heart, Brain } from 'lucide-react';

interface Option {
  text: string;
  value: number;
}

interface Question {
  id: number;
  title: string;
  icon: string;
  subtitle?: string;
  options: Option[];
}

interface Answers {
  [key: number]: number;
}

const HeadacheForm: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showResult, setShowResult] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const questions: Question[] = [
    {
      id: 1,
      title: "¿Con qué frecuencia te duele la cabeza al mes?",
      icon: "📅",
      options: [
        { text: "1-4 días al mes", value: 1 },
        { text: "5-14 días al mes", value: 3 },
        { text: "15 o más días al mes", value: 5 }
      ]
    },
    {
      id: 2,
      title: "¿Cuánto tiempo suele durarte el dolor cuando aparece?",
      icon: "⏱️",
      options: [
        { text: "Menos de 4 horas", value: 1 },
        { text: "Entre 4 y 72 horas", value: 3 },
        { text: "Más de 72 horas o todo el tiempo", value: 5 }
      ]
    },
    {
      id: 3,
      title: "¿Qué tan fuerte es el dolor normalmente?",
      icon: "💢",
      options: [
        { text: "Leve (puedo hacer mis actividades)", value: 1 },
        { text: "Moderado (me cuesta pero las hago)", value: 3 },
        { text: "Severo (no puedo hacer nada)", value: 5 }
      ]
    },
    {
      id: 4,
      title: "¿Dónde sientes el dolor principalmente?",
      icon: "🎯",
      options: [
        { text: "En ambos lados de la cabeza", value: 1 },
        { text: "A veces un lado, a veces otro", value: 3 },
        { text: "Siempre en un solo lado", value: 5 }
      ]
    },
    {
      id: 5,
      title: "¿Tienes náuseas o vómito con el dolor?",
      icon: "🤢",
      options: [
        { text: "Nunca", value: 0 },
        { text: "A veces náuseas leves", value: 2 },
        { text: "Frecuentemente náuseas", value: 3 },
        { text: "Casi siempre náuseas o vómito", value: 5 }
      ]
    },
    {
      id: 6,
      title: "¿Te molesta mucho la luz o el ruido cuando te duele?",
      icon: "💡",
      options: [
        { text: "No me molesta", value: 0 },
        { text: "Me molesta un poco", value: 2 },
        { text: "Me molesta bastante", value: 3 },
        { text: "Me obliga a estar en un cuarto oscuro y silencioso", value: 5 }
      ]
    },
    {
      id: 7,
      title: "¿Ves luces, manchas o tienes hormigueo ANTES del dolor?",
      icon: "✨",
      options: [
        { text: "Nunca", value: 0 },
        { text: "Muy rara vez", value: 2 },
        { text: "A veces sí", value: 4 },
        { text: "Casi siempre", value: 5 }
      ]
    },
    {
      id: 8,
      title: "¿Cuántas cosas hacen que te duela la cabeza?",
      icon: "⚡",
      subtitle: "(Estrés, falta de sueño, ciertos alimentos, cambios de clima, etc.)",
      options: [
        { text: "Ninguna en especial", value: 0 },
        { text: "1 o 2 cosas", value: 2 },
        { text: "3 o más cosas", value: 4 }
      ]
    },
    {
      id: 9,
      title: "¿Alguien en tu familia también sufre de dolores de cabeza?",
      icon: "👨‍👩‍👧‍👦",
      options: [
        { text: "No", value: 0 },
        { text: "Tal vez, no estoy seguro/a", value: 2 },
        { text: "Sí, un familiar", value: 3 },
        { text: "Sí, varios familiares", value: 5 }
      ]
    },
    {
      id: 10,
      title: "¿Tienes alguno de estos problemas de salud?",
      icon: "🏥",
      subtitle: "(Presión alta, diabetes, problemas de tiroides, ansiedad, depresión)",
      options: [
        { text: "Ninguno", value: 0 },
        { text: "Uno de ellos", value: 3 },
        { text: "Dos o más", value: 5 }
      ]
    },
    {
      id: 11,
      title: "¿Cuántos días al mes NO puedes hacer tus actividades normales por el dolor?",
      icon: "📉",
      options: [
        { text: "Ningún día o muy pocos", value: 0 },
        { text: "1-4 días al mes", value: 2 },
        { text: "5-9 días al mes", value: 3 },
        { text: "10 o más días al mes", value: 5 }
      ]
    },
    {
      id: 12,
      title: "¿Cómo te afecta emocionalmente el dolor de cabeza?",
      icon: "😔",
      options: [
        { text: "Poco o nada", value: 0 },
        { text: "Me molesta pero lo manejo", value: 2 },
        { text: "Me estresa o me pone triste", value: 3 },
        { text: "Me afecta mucho, me siento desesperado/a", value: 5 }
      ]
    },
    {
      id: 13,
      title: "¿Cuántos días al mes tomas pastillas para el dolor?",
      icon: "💊",
      options: [
        { text: "Menos de 5 días", value: 1 },
        { text: "5-9 días", value: 3 },
        { text: "10 o más días", value: 5 }
      ]
    },
    {
      id: 14,
      title: "¿Has notado alguno de estos síntomas? (MUY IMPORTANTE)",
      icon: "🚨",
      subtitle: "(Dolor de cabeza explosivo súbito, debilidad en brazo/pierna, dificultad para hablar, convulsiones, fiebre alta con el dolor)",
      options: [
        { text: "Ninguno de estos", value: 0 },
        { text: "Tal vez algo similar pero leve", value: 3 },
        { text: "SÍ, he tenido uno o más de estos síntomas", value: 5 }
      ]
    },
    {
      id: 15,
      title: "¿Te gustaría recibir un manejo completo para tus dolores de cabeza?",
      icon: "💚",
      subtitle: "(Tratamiento, seguimiento, recomendaciones de estilo de vida)",
      options: [
        { text: "No estoy seguro/a", value: 0 },
        { text: "Tal vez, depende", value: 2 },
        { text: "Sí, definitivamente", value: 3 }
      ]
    }
  ];

  const handleAnswer = (value: number) => {
    setIsAnimating(true);
    setAnswers({ ...answers, [currentQuestion]: value });
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResult(true);
      }
      setIsAnimating(false);
    }, 300);
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentQuestion(currentQuestion - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const calculateResult = () => {
    const total = Object.values(answers).reduce((sum, val) => sum + val, 0);
    const alarmValue = answers[13]; // Pregunta 14 (índice 13)

    if (alarmValue === 5) {
      return {
        score: total,
        level: "ALTO URGENTE",
        color: "bg-red-600",
        icon: "🚨",
        message: "Has reportado signos de alarma neurológica. Debes acudir de inmediato a un servicio de urgencias.",
        action: "ACUDE A URGENCIAS AHORA"
      };
    }

    if (total >= 0 && total <= 19) {
      return {
        score: total,
        level: "BAJO",
        color: "bg-green-500",
        icon: "✅",
        message: "Tu resultado sugiere un riesgo bajo. Aun así, si el dolor empeora o cambia, consulta a un profesional.",
        action: "Mantén buenos hábitos y observa cambios"
      };
    }

    if (total >= 20 && total <= 39) {
      return {
        score: total,
        level: "MODERADO",
        color: "bg-yellow-500",
        icon: "⚠️",
        message: "Tu resultado sugiere un riesgo moderado, compatible con posible migraña episódica. Es recomendable una valoración neurológica.",
        action: "Agenda una cita con neurología"
      };
    }

    return {
      score: total,
      level: "ALTO",
      color: "bg-orange-500",
      icon: "🔴",
      message: "Tu resultado sugiere un riesgo alto, compatible con migraña crónica o cefalea muy discapacitante. Recomendamos valoración especializada y manejo integral.",
      action: "Necesitas atención especializada urgente"
    };
  };

  const resetForm = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];

  if (showResult) {
    const result = calculateResult();
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 animate-fade-in">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-bounce">{result.icon}</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              Tu Resultado
            </h2>
            <div className={`inline-block ${result.color} text-white px-6 py-3 rounded-full text-xl font-bold mb-4`}>
              RIESGO {result.level}
            </div>
            <div className="text-5xl font-bold text-gray-700 mb-2">
              {result.score} puntos
            </div>
            <p className="text-sm text-gray-500">Puntuación Total de Dolor de Cabeza</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 mb-6">
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              {result.message}
            </p>
            <div className={`${result.color} text-white px-4 py-3 rounded-xl font-semibold text-center`}>
              {result.action}
            </div>
          </div>

          <button
            onClick={resetForm}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Hacer otra evaluación
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header con progreso */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600">
              Pregunta {currentQuestion + 1} de {questions.length}
            </span>
            <span className="text-sm font-semibold text-purple-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Card principal */}
        <div className={`bg-white rounded-3xl shadow-2xl p-8 transition-all duration-300 ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
          {/* Icono y título */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 animate-bounce-slow">{currentQ.icon}</div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              {currentQ.title}
            </h2>
            {currentQ.subtitle && (
              <p className="text-sm text-gray-500 mt-2">{currentQ.subtitle}</p>
            )}
          </div>

          {/* Opciones */}
          <div className="space-y-3 mb-8">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-5 rounded-xl text-left transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                  answers[currentQuestion] === option.value
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">{option.text}</span>
                  {answers[currentQuestion] === option.value && (
                    <Check className="w-6 h-6 animate-scale-in" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Botones de navegación */}
          <div className="flex gap-3">
            {currentQuestion > 0 && (
              <button
                onClick={handleBack}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
                Anterior
              </button>
            )}
          </div>
        </div>

        {/* Footer informativo */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p className="flex items-center justify-center gap-2">
            <Brain className="w-4 h-4" />
            Tus respuestas nos ayudan a evaluar tu situación
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes scale-in {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default HeadacheForm;