import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  Info, 
  RefreshCw, 
  ShieldCheck, 
  Sparkles, 
  XCircle 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AQIBadge } from '../components/AQIBadge';

interface KnowledgeArticle {
  id: string;
  title: string;
  category: 'Atmospheric Physics' | 'Health Science' | 'Standards & Regulations';
  summary: string;
  keyPoints: string[];
  takeaway: string;
}

interface MythFact {
  id: string;
  myth: string;
  fact: string;
  explanation: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const ARTICLES: KnowledgeArticle[] = [
  {
    id: 'pm-size-difference',
    title: 'PM2.5 vs PM10: Size Matters Deep in Your Lungs',
    category: 'Health Science',
    summary: 'Particulate matter is categorized by aerodynamic diameter. While PM10 is filtered by upper nasal airways, PM2.5 penetrates deep alveolar boundaries.',
    keyPoints: [
      'PM10 (coarse particles <= 10µm): Dust, pollen, mold spores. Generally trapped in nasal cilia and throat.',
      'PM2.5 (fine particles <= 2.5µm): Combustion smoke, vehicle exhaust, industrial sulfate aerosols. About 30 times thinner than a human hair.',
      'Ultrafine penetration: PM2.5 crosses directly into the bloodstream through alveolar capillaries, contributing to systemic vascular inflammation.'
    ],
    takeaway: 'Standard cloth masks or surgical masks allow up to 80% of PM2.5 to slip through. Only certified N95/FFP2 respirators create an electrostatically sealed barrier.'
  },
  {
    id: 'thermal-inversion',
    title: 'Winter Thermal Inversions: Why Urban Smog Traps Low',
    category: 'Atmospheric Physics',
    summary: 'Under standard conditions, air temperature decreases with altitude. During winter nights, rapid ground radiation flips this gradient, trapping pollution.',
    keyPoints: [
      'Normal lapse rate: Warm ground air rises and disperses pollutants vertically into the upper troposphere.',
      'Inversion lid: Cool ground air becomes denser than the warm layer above it, acting as an atmospheric blanket or ceiling.',
      'Stagnant wind speeds: Without horizontal winds (>12 km/h) to flush the urban basin, tailpipe emissions and smoke concentrate at pedestrian breathing height.'
    ],
    takeaway: 'Morning hours (6:00 AM - 8:30 AM) during winter typically exhibit the densest inversion layer. Shift high-intensity cardio to midday when solar heating breaks the cap.'
  },
  {
    id: 'cpcb-indian-naqi',
    title: 'Demystifying the Indian National Air Quality Index (NAQI)',
    category: 'Standards & Regulations',
    summary: 'India’s CPCB NAQI uses an 8-pollutant sub-index max formula. Learn how 24-hour concentration averages determine whether air is Good, Moderate, or Severe.',
    keyPoints: [
      '8 Key Pollutants monitored: PM2.5, PM10, NO2, SO2, CO, O3, NH3, and Lead (Pb).',
      'The "Max Operator": The overall city AQI is determined by whichever single pollutant sub-index is currently highest (typically PM2.5 or PM10 in northern plains).',
      'Breakpoints calibrated for tropical urban baselines: Severe threshold begins at 401+ (PM2.5 > 250 µg/m³), indicating health risks even for healthy individuals.'
    ],
    takeaway: 'Always identify the "Dominant Pollutant." If PM2.5 is the driver, particulate filtration (HEPA/N95) is required. If Ozone (O3) is the driver during hot afternoons, particulate masks will not filter gaseous ozone.'
  },
  {
    id: 'indoor-air-dynamics',
    title: 'Indoor Air Quality: Hidden Toxins Behind Closed Doors',
    category: 'Health Science',
    summary: 'Indoor air can often be 2 to 5 times more polluted than outdoor air due to synthetic VOCs, cooking fuel emissions, and inadequate exchange rates.',
    keyPoints: [
      'Volatile Organic Compounds (VOCs): Emitted by paints, synthetic furnishings, air fresheners, and cleaning solvents.',
      'Combustion byproducts: Cooking with gas stoves or incense without active extraction elevates carbon monoxide and ultrafine particulate counts.',
      'Filtration fundamentals: True HEPA filters capture 99.97% of particles down to 0.3 microns through inertial impaction, interception, and diffusion.'
    ],
    takeaway: 'Run HEPA purifiers continuously on auto-mode in bedrooms, and always use ducted kitchen exhaust during high-heat cooking.'
  }
];

const MYTHS_FACTS: MythFact[] = [
  {
    id: 'myth-1',
    myth: 'Cloth handkerchiefs or surgical masks provide good protection against winter smog.',
    fact: 'Myth. Only N95 / FFP2 respirators filter PM2.5 effectively.',
    explanation: 'Cloth handkerchiefs and surgical masks are designed to stop large droplets, not microscopic 2.5 micron particles. Fine PM2.5 flows freely around the gaps and through porous fabric weave.'
  },
  {
    id: 'myth-2',
    myth: 'If the sky looks clear and sunny, the air quality is definitely safe.',
    fact: 'Myth. Invisible gases like ground-level Ozone (O3) and ultrafine PM2.5 peak in clear sunlight.',
    explanation: 'Secondary ozone forms when sunlight triggers photochemical reactions between NOx and VOCs. You cannot see ozone, yet it acts as a strong respiratory irritant during sunny afternoons.'
  },
  {
    id: 'myth-3',
    myth: 'Indoor house plants are sufficient to clean heavily polluted indoor room air.',
    fact: 'Myth. Plants cannot match the clean air delivery rate (CADR) of an active HEPA filter.',
    explanation: 'While NASA studies showed plants metabolize trace VOCs in sealed chambers over weeks, a living room requires hundreds of potted plants to equal the particulate removal rate of one modest mechanical HEPA filter.'
  },
  {
    id: 'myth-4',
    myth: 'Air pollution only impacts people with existing asthma or lung disease.',
    fact: 'Myth. PM2.5 affects the cardiovascular system, bloodstream, and cognition in everyone.',
    explanation: 'Fine particulates enter alveolar capillaries, triggering arterial inflammation, increased blood viscosity, hypertension, and long-term cardiovascular stress even in healthy athletic individuals.'
  }
];

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Which particulate size fraction is small enough to cross into your bloodstream?',
    options: ['PM10 (Pollen & Dust)', 'PM2.5 (Combustion Aerosols)', 'Beach Sand (>100µm)', 'Nasal Mucus Droplets'],
    correctIndex: 1,
    explanation: 'PM2.5 particles are smaller than 2.5 microns, allowing them to bypass nasal cilia and penetrate alveolar walls directly into capillaries.'
  },
  {
    id: 2,
    question: 'Why does air pollution spike in North Indian cities during early winter mornings?',
    options: [
      'More cars are driving at 5 AM than midday',
      'Thermal inversions trap pollutants under a cold ground air blanket',
      'The sun burns away all atmospheric oxygen',
      'Plants emit excessive carbon dioxide at sunrise'
    ],
    correctIndex: 1,
    explanation: 'Radiational cooling of the earth surface creates a layer of cold, dense air near the ground beneath warmer air, sealing particulate matter close to the ground.'
  },
  {
    id: 3,
    question: 'According to the Indian NAQI scale, what does an AQI between 201 and 300 indicate?',
    options: ['Good', 'Moderate', 'Poor (Breathing discomfort to most people on prolonged exposure)', 'Severe'],
    correctIndex: 2,
    explanation: 'On the Indian NAQI scale: 0-50 Good, 51-100 Satisfactory, 101-200 Moderate, 201-300 Poor, 301-400 Very Poor, and 401-500 Severe.'
  },
  {
    id: 4,
    question: 'What is the most effective mask type for filtering particulate matter during elevated AQI?',
    options: ['Cotton Bandana', 'Single-ply surgical mask', 'N95 / FFP2 tight-fitting respirator', 'Silk scarf'],
    correctIndex: 2,
    explanation: 'N95/FFP2 respirators are constructed with electrostatic melt-blown nonwoven fibers certified to filter at least 95% of 0.3 micron airborne test aerosols.'
  }
];

export const LearningHubPage: React.FC = () => {
  const { airData, selectedCity } = useApp();

  // Quiz state
  const [userAnswers, setUserAnswers] = useState<{ [qId: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const handleSelectOption = (qId: number, optIdx: number) => {
    if (quizSubmitted) return;
    setUserAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) score++;
    });
    return score;
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Header Banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#65BFA7]/20 text-[#2C6E5C] border border-[#65BFA7]/40 text-xs font-medium mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#2C6E5C]" />
              <span>Pollution Knowledge & Scientific Insights</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-light text-[#17191C] tracking-tight">
              Air Quality Learning Hub
            </h1>
            <p className="text-xs sm:text-sm text-[#6F7782] mt-1 max-w-2xl font-normal">
              Understand atmospheric physics, biological impacts of PM2.5, myth-busting scientific facts, and test your environmental IQ.
            </p>
          </div>

          {airData && (
            <div className="p-4 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9] text-right shrink-0">
              <div className="text-[11px] text-[#6F7782] font-medium uppercase">{selectedCity} Live Status</div>
              <div className="flex items-center justify-end gap-2 mt-1">
                <span className="text-2xl font-light text-[#17191C]">{airData.aqi}</span>
                <AQIBadge aqi={airData.aqi} category={airData.category} size="sm" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 1: Scientific Knowledge Articles */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-[#536C8A]" />
          <h2 className="text-lg font-medium text-[#17191C]">Foundational Environmental Science</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ARTICLES.map((article) => (
            <div 
              key={article.id}
              className="bg-white rounded-2xl p-6 border border-[#E4E5E9] shadow-2xs hover:border-[#A8B9D0]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#F9F9FB] text-[#536C8A] border border-[#E4E5E9] mb-2.5">
                  {article.category}
                </div>
                <h3 className="text-base font-semibold text-[#17191C] mb-2">{article.title}</h3>
                <p className="text-xs text-[#6F7782] leading-relaxed mb-4">{article.summary}</p>

                <div className="space-y-2 mb-4 bg-[#F9F9FB] p-3.5 rounded-xl border border-[#E4E5E9]/60">
                  <div className="text-[11px] font-semibold text-[#17191C] uppercase tracking-wider">Key Scientific Mechanics:</div>
                  <ul className="space-y-1.5 text-xs text-[#6F7782]">
                    {article.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#65BFA7] font-bold mt-0.5">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E4E5E9] text-xs text-[#2C6E5C] bg-[#65BFA7]/10 p-2.5 rounded-xl border border-[#65BFA7]/30">
                <span className="font-semibold">Actionable Rule: </span>{article.takeaway}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Myth vs Fact Interactive Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#536C8A]" />
          <h2 className="text-lg font-medium text-[#17191C]">Common Air Quality Myths vs Scientific Reality</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MYTHS_FACTS.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl p-5 border border-[#E4E5E9] shadow-2xs hover:border-[#A8B9D0]/50 transition-all"
            >
                <div className="flex items-start gap-2.5">
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wide">Common Belief:</span>
                    <p className="text-xs sm:text-sm font-medium text-[#17191C] mt-0.5">{item.myth}</p>
                  </div>
                </div>

                <div className="mt-3.5 pt-3.5 border-t border-[#E4E5E9]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#2C6E5C] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[11px] font-bold text-[#2C6E5C] uppercase tracking-wide">Scientific Fact:</span>
                      <p className="text-xs font-semibold text-[#17191C] mt-0.5">{item.fact}</p>
                      <p className="text-xs text-[#6F7782] mt-1.5 leading-relaxed">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              </div>
          ))}
        </div>
      </section>

      {/* Section 3: Interactive Air Quality IQ Quiz */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E5E9] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7B5D9]/25 text-[#536C8A] border border-[#C7B5D9]/50 text-xs font-medium mb-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Interactive Knowledge Check</span>
            </div>
            <h2 className="text-xl font-light text-[#17191C]">Air Quality IQ Quiz</h2>
            <p className="text-xs text-[#6F7782]">Test your knowledge on airborne particulate dynamics and health protections.</p>
          </div>

          {quizSubmitted && (
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-[#65BFA7]/15 border border-[#65BFA7]/40 text-right">
                <span className="text-xs text-[#2C6E5C] font-medium block">Your Score</span>
                <span className="text-xl font-semibold text-[#17191C]">{calculateScore()} / {QUIZ_QUESTIONS.length}</span>
              </div>
              <button
                onClick={resetQuiz}
                className="p-2.5 rounded-xl border border-[#E4E5E9] text-[#6F7782] hover:text-[#17191C] hover:bg-[#F9F9FB] transition-colors"
                title="Reset Quiz"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {QUIZ_QUESTIONS.map((q) => {
            const selected = userAnswers[q.id];
            return (
              <div key={q.id} className="p-4 sm:p-5 rounded-2xl bg-[#F9F9FB] border border-[#E4E5E9]/70 space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#536C8A] text-white flex items-center justify-center text-xs font-semibold shrink-0">
                    {q.id}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#17191C] pt-0.5">{q.question}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 pl-8">
                  {q.options.map((opt, optIdx) => {
                    let optionStyle = 'bg-white border-[#E4E5E9] text-[#17191C] hover:border-[#536C8A]/40';

                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        optionStyle = 'bg-[#65BFA7]/20 border-[#65BFA7] text-[#2C6E5C] font-semibold';
                      } else if (selected === optIdx && optIdx !== q.correctIndex) {
                        optionStyle = 'bg-rose-50 border-rose-300 text-rose-700 font-medium';
                      } else {
                        optionStyle = 'bg-white/60 border-[#E4E5E9]/60 text-[#6F7782] opacity-60';
                      }
                    } else if (selected === optIdx) {
                      optionStyle = 'bg-[#536C8A] border-[#536C8A] text-white font-medium';
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={quizSubmitted}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`text-left p-3 rounded-xl border text-xs transition-all ${optionStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="mt-2 pl-8 pt-2 text-xs text-[#6F7782] border-t border-[#E4E5E9]/60">
                    <span className="font-semibold text-[#17191C]">Explanation: </span>{q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!quizSubmitted ? (
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setQuizSubmitted(true)}
              disabled={Object.keys(userAnswers).length < QUIZ_QUESTIONS.length}
              className={`py-2.5 px-6 rounded-xl text-xs sm:text-sm font-medium transition-all shadow-xs ${
                Object.keys(userAnswers).length === QUIZ_QUESTIONS.length
                  ? 'bg-[#536C8A] hover:bg-[#435770] text-white active:scale-98'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
              }`}
            >
              Submit Quiz ({Object.keys(userAnswers).length}/{QUIZ_QUESTIONS.length} Answered)
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-[#65BFA7]/15 border border-[#65BFA7]/40 flex items-center justify-between text-xs text-[#2C6E5C]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Great job learning the facts behind clean air science!</span>
            </div>
            <button
              onClick={resetQuiz}
              className="px-3 py-1 rounded-lg bg-white border border-[#65BFA7]/40 font-medium hover:bg-[#65BFA7]/10"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default LearningHubPage;
