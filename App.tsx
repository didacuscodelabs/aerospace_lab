
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { UserData, View, Module, Lesson, QuizQuestion } from './types';
import { LEVELS } from './constants';
import { MODULES, QUIZZES } from './data/modules';
import { ACHIEVEMENTS } from './data/achievements';
import Card from './components/ui/Card';
import ProgressBar from './components/gamification/ProgressBar';
import KatexRenderer from './components/KatexRenderer';
import DeltaVCalculator from './components/simulations/DeltaVCalculator';
import OrbitVisualizer from './components/simulations/OrbitVisualizer';

const initialUserData: UserData = {
  username: "Cadete",
  xp: 0,
  level: 1,
  completedLessons: [],
  completedQuizzes: [],
  unlockedAchievements: [],
};

// --- Helper Functions ---
const getCurrentLevel = (xp: number) => {
    return LEVELS.slice().reverse().find(l => xp >= l.minXp) || LEVELS[0];
};

const getNextLevel = (level: number) => {
    return LEVELS.find(l => l.level === level + 1);
};


// --- Components ---

const Header: React.FC<{ userData: UserData }> = ({ userData }) => {
    const currentLevel = getCurrentLevel(userData.xp);
    const nextLevel = getNextLevel(currentLevel.level);
    const xpForNextLevel = nextLevel ? nextLevel.minXp - currentLevel.minXp : 0;
    const xpInCurrentLevel = userData.xp - currentLevel.minXp;

    return (
        <header className="bg-[#1A1A2E]/50 backdrop-blur-md p-4 flex justify-between items-center border-b border-white/10 sticky top-0 z-10">
            <h1 className="text-2xl font-space-grotesk text-white">AeroLab</h1>
            <div className="flex items-center space-x-4 w-1/3">
                <div className="w-full">
                    <ProgressBar value={xpInCurrentLevel} max={xpForNextLevel || 1} />
                </div>
                <div className="text-right">
                    <p className="text-sm text-[#00FF88] font-bold">{currentLevel.name} (Lvl {currentLevel.level})</p>
                    <p className="text-xs text-[#B0B0B0] font-jetbrains-mono">{userData.xp} XP</p>
                </div>
            </div>
        </header>
    );
};

const Sidebar: React.FC<{ setView: (view: View) => void, currentView: View }> = ({ setView, currentView }) => {
    const navItems = [
        { name: 'Dashboard', view: { type: 'DASHBOARD' } as View },
        { name: 'Módulos', view: { type: 'MODULES' } as View },
        { name: 'Simuladores', view: { type: 'SIMULATORS' } as View },
        { name: 'Logros', view: { type: 'ACHIEVEMENTS' } as View },
        { name: 'Perfil', view: { type: 'PROFILE' } as View },
    ];

    const isActive = (view: View) => {
        return view.type === currentView.type;
    };

    return (
        <aside className="w-64 bg-[#0A0A1A] p-6 border-r border-white/10 flex flex-col">
            <nav className="flex-grow">
                <ul>
                    {navItems.map(item => (
                        <li key={item.name} className="mb-4">
                            <button
                                onClick={() => setView(item.view)}
                                className={`w-full text-left px-4 py-2 rounded-md transition-all duration-200 font-space-grotesk text-lg ${isActive(item.view) ? 'bg-[#7B2CBF] text-white' : 'text-[#B0B0B0] hover:bg-[#1A1A2E] hover:text-white'}`}
                            >
                                {item.name}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="text-center text-xs text-gray-500">
                <p>&copy; 2024 AeroLab</p>
                <p>El futuro es hacia arriba.</p>
            </div>
        </aside>
    );
};

const Dashboard: React.FC<{ userData: UserData, setView: (view: View) => void }> = ({ userData, setView }) => {
    const totalLessons = useMemo(() => MODULES.reduce((acc, mod) => acc + mod.lessons.length, 0), []);
    const completedPercentage = (userData.completedLessons.length / totalLessons) * 100;

    return (
        <div className="space-y-8">
            <h2 className="text-4xl font-space-grotesk text-white">Bienvenido, {userData.username}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <h3 className="font-space-grotesk text-xl text-[#00D9FF]">Progreso Total</h3>
                    <p className="text-4xl font-jetbrains-mono mt-2">{completedPercentage.toFixed(1)}%</p>
                    <ProgressBar value={userData.completedLessons.length} max={totalLessons} label={`${userData.completedLessons.length} de ${totalLessons} lecciones`} />
                </Card>
                <Card>
                    <h3 className="font-space-grotesk text-xl text-[#FF6B35]">Nivel Actual</h3>
                     <p className="text-3xl font-jetbrains-mono mt-2">{getCurrentLevel(userData.xp).name}</p>
                     <p className="text-sm text-[#B0B0B0]">{userData.xp} XP</p>
                </Card>
                <Card>
                    <h3 className="font-space-grotesk text-xl text-[#00FF88]">Logros Desbloqueados</h3>
                    <p className="text-4xl font-jetbrains-mono mt-2">{userData.unlockedAchievements.length} / {ACHIEVEMENTS.length}</p>
                    <div className="flex mt-2 space-x-2">
                        {ACHIEVEMENTS.filter(a => userData.unlockedAchievements.includes(a.id)).map(a => 
                           <span key={a.id} title={a.name} className="text-2xl">{a.icon}</span> 
                        )}
                    </div>
                </Card>
            </div>
             <div>
                <h3 className="font-space-grotesk text-2xl text-white mb-4">Continuar Aprendiendo</h3>
                <div className="space-y-4">
                    {/* Placeholder for next lesson logic */}
                    <Card className="hover:bg-[#1A1A2E]/80 cursor-pointer" onClick={() => setView({ type: 'MODULE_DETAIL', moduleId: 'mod_2' })}>
                        <h4 className="font-space-grotesk text-xl text-[#00D9FF]">Mecánica Orbital Avanzada</h4>
                        <p className="text-[#B0B0B0]">Continúa tu viaje para dominar el movimiento celestial.</p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const ModuleList: React.FC<{ setView: (view: View) => void, userData: UserData }> = ({ setView, userData }) => (
    <div className="space-y-8">
        <h2 className="text-4xl font-space-grotesk text-white">Módulos Académicos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map(module => {
                 const completedLessonsInModule = module.lessons.filter(l => userData.completedLessons.includes(l.id)).length;
                 const progress = (completedLessonsInModule / module.lessons.length) * 100;
                return (
                    <Card key={module.id} className="flex flex-col justify-between hover:scale-105 transform transition-transform duration-300">
                        <div>
                            <h3 className="font-space-grotesk text-2xl text-[#00D9FF]">{module.title}</h3>
                            <p className="text-sm text-[#B0B0B0] mt-2 mb-4">{module.description}</p>
                        </div>
                        <div>
                            <ProgressBar value={completedLessonsInModule} max={module.lessons.length} label={`${completedLessonsInModule}/${module.lessons.length} lecciones`} />
                            <button 
                                onClick={() => setView({ type: 'MODULE_DETAIL', moduleId: module.id })}
                                className="mt-4 w-full bg-[#7B2CBF] text-white font-bold py-2 px-4 rounded hover:bg-[#9d4edd] transition-colors"
                            >
                                Iniciar Módulo
                            </button>
                        </div>
                    </Card>
                )
            })}
        </div>
    </div>
);

const ModuleDetail: React.FC<{ module: Module, setView: (view: View) => void, userData: UserData, completeQuiz: (quizId: string, xp: number) => void }> = ({ module, setView, userData, completeQuiz }) => {
    const [showQuiz, setShowQuiz] = useState(false);
    const quiz = QUIZZES[`quiz_${module.id}`];

    if (showQuiz && quiz) {
        return <QuizComponent quiz={quiz} onComplete={() => {
            completeQuiz(quiz.id, quiz.xp_reward);
            setShowQuiz(false);
        }} userData={userData} />;
    }

    return (
        <div className="space-y-8">
            <button onClick={() => setView({ type: 'MODULES' })} className="text-[#00D9FF] hover:underline">&larr; Volver a Módulos</button>
            <h2 className="text-4xl font-space-grotesk text-white">{module.title}</h2>
            <p className="text-lg text-[#B0B0B0]">{module.description}</p>
            <div className="space-y-4">
                {module.lessons.map(lesson => (
                    <Card 
                        key={lesson.id} 
                        className="flex justify-between items-center hover:bg-[#1A1A2E]/80 cursor-pointer"
                        onClick={() => setView({ type: 'LESSON', moduleId: module.id, lessonId: lesson.id })}
                    >
                        <div>
                            <h4 className="font-space-grotesk text-xl text-white">{lesson.title}</h4>
                            <p className="text-sm text-[#B0B0B0]">{lesson.duration} &bull; {lesson.xp_reward} XP</p>
                        </div>
                        {userData.completedLessons.includes(lesson.id) && (
                            <span className="text-2xl text-[#00FF88]">✔</span>
                        )}
                    </Card>
                ))}
            </div>
            {quiz && (
                 <Card className="bg-[#1A1A2E]">
                     <div className="flex justify-between items-center">
                         <div>
                            <h3 className="font-space-grotesk text-xl text-[#FF6B35]">Examen Final del Módulo</h3>
                            <p className="text-sm text-[#B0B0B0]">{quiz.xp_reward} XP</p>
                         </div>
                         <button 
                             onClick={() => setShowQuiz(true)}
                             className="bg-[#FF6B35] text-white font-bold py-2 px-6 rounded hover:bg-[#ff855a] transition-colors disabled:bg-gray-500"
                             disabled={userData.completedQuizzes.includes(quiz.id)}
                         >
                             {userData.completedQuizzes.includes(quiz.id) ? 'Completado' : 'Iniciar Examen'}
                         </button>
                     </div>
                 </Card>
            )}
        </div>
    );
};

const LessonDetail: React.FC<{ lesson: Lesson, moduleId: string, setView: (view: View) => void, completeLesson: (lessonId: string, xp: number) => void }> = ({ lesson, moduleId, setView, completeLesson }) => {
    return (
        <div className="space-y-8">
             <button onClick={() => setView({ type: 'MODULE_DETAIL', moduleId: moduleId })} className="text-[#00D9FF] hover:underline">&larr; Volver al Módulo</button>
            <h2 className="text-4xl font-space-grotesk text-white">{lesson.title}</h2>
            <div className="space-y-6">
                {lesson.sections.map((section, index) => (
                    <Card key={index}>
                        <h3 className="text-2xl font-space-grotesk text-[#00D9FF] mb-4">{section.title}</h3>
                        <KatexRenderer content={section.content} />
                        {section.type === 'simulacion' && section.simulationId && (
                             <button 
                                onClick={() => setView({ type: 'SIMULATORS' })}
                                className="mt-4 bg-[#7B2CBF] text-white font-bold py-2 px-4 rounded hover:bg-[#9d4edd] transition-colors"
                            >
                                Ir al Simulador
                            </button>
                        )}
                    </Card>
                ))}
            </div>
            <button
                onClick={() => completeLesson(lesson.id, lesson.xp_reward)}
                className="w-full bg-[#00FF88] text-[#0A0A1A] font-bold py-3 px-6 rounded hover:bg-[#33ff99] transition-colors text-lg"
            >
                Marcar como completada ({lesson.xp_reward} XP)
            </button>
        </div>
    );
};

const Simulators: React.FC = () => (
    <div className="space-y-8">
        <h2 className="text-4xl font-space-grotesk text-white">Laboratorio de Simulación</h2>
        <div className="space-y-8">
            <DeltaVCalculator />
            <OrbitVisualizer />
        </div>
    </div>
);

const QuizComponent: React.FC<{ quiz: any, onComplete: () => void, userData: UserData }> = ({ quiz, onComplete, userData }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showResult, setShowResult] = useState(false);

    const question = quiz.questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correctAnswer;

    const handleNext = () => {
        setShowResult(false);
        setSelectedAnswer(null);
        if (currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            onComplete();
        }
    };
    
    if (userData.completedQuizzes.includes(quiz.id)) {
        return <Card><p className="text-[#00FF88]">Ya has completado este examen.</p></Card>
    }

    return (
        <Card>
            <h3 className="text-2xl font-space-grotesk text-[#FF6B35] mb-4">{quiz.title}</h3>
            <div className="font-space-grotesk text-lg text-white mb-6">
                <KatexRenderer content={question.question} />
            </div>
            <div className="space-y-3">
                {question.options.map((option: string, index: number) => (
                    <button
                        key={index}
                        onClick={() => !showResult && setSelectedAnswer(index)}
                        className={`w-full text-left p-3 rounded border-2 transition-colors ${
                            showResult && index === question.correctAnswer ? 'border-[#00FF88] bg-[#00FF88]/20' :
                            showResult && index === selectedAnswer && !isCorrect ? 'border-[#FF3366] bg-[#FF3366]/20' :
                            selectedAnswer === index ? 'border-[#00D9FF]' : 'border-white/20 hover:border-[#00D9FF]'
                        }`}
                    >
                        {option}
                    </button>
                ))}
            </div>
            {showResult && (
                <Card className="mt-6 bg-[#0A0A1A]">
                    <h4 className={`text-xl font-bold ${isCorrect ? 'text-[#00FF88]' : 'text-[#FF3366]'}`}>
                        {isCorrect ? 'Correcto' : 'Incorrecto'}
                    </h4>
                    <p className="text-[#B0B0B0] mt-2">{question.explanation}</p>
                </Card>
            )}
            <div className="mt-6 flex justify-end">
                {showResult ? (
                    <button onClick={handleNext} className="bg-[#7B2CBF] text-white font-bold py-2 px-6 rounded">
                        {currentQuestionIndex === quiz.questions.length - 1 ? 'Finalizar' : 'Siguiente'}
                    </button>
                ) : (
                    <button onClick={() => setShowResult(true)} disabled={selectedAnswer === null} className="bg-[#00D9FF] text-[#0A0A1A] font-bold py-2 px-6 rounded disabled:bg-gray-600">
                        Confirmar
                    </button>
                )}
            </div>
        </Card>
    );
};

const Achievements: React.FC<{userData: UserData}> = ({userData}) => (
     <div className="space-y-8">
        <h2 className="text-4xl font-space-grotesk text-white">Logros Desbloqueados</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map(ach => {
                const isUnlocked = userData.unlockedAchievements.includes(ach.id);
                return (
                    <Card key={ach.id} className={`${isUnlocked ? 'border-[#00FF88]' : 'opacity-50'}`}>
                        <div className="flex items-center space-x-4">
                            <span className="text-4xl">{ach.icon}</span>
                            <div>
                                <h3 className={`font-space-grotesk text-xl ${isUnlocked ? 'text-[#00FF88]' : 'text-white'}`}>{ach.name}</h3>
                                <p className="text-sm text-[#B0B0B0]">{ach.description}</p>
                            </div>
                        </div>
                    </Card>
                );
            })}
        </div>
    </div>
);


const Profile: React.FC<{ resetProgress: () => void }> = ({ resetProgress }) => (
    <div className="space-y-8">
        <h2 className="text-4xl font-space-grotesk text-white">Perfil y Configuración</h2>
        <Card>
            <h3 className="text-xl font-space-grotesk text-white mb-4">Gestión de Datos</h3>
            <p className="text-[#B0B0B0] mb-4">Reinicia todo tu progreso. Esta acción no se puede deshacer.</p>
            <button 
                onClick={() => {
                    if(window.confirm('¿Estás seguro de que quieres borrar todo tu progreso?')) {
                        resetProgress();
                    }
                }}
                className="bg-[#FF3366] text-white font-bold py-2 px-4 rounded hover:bg-[#ff4d79] transition-colors"
            >
                Reiniciar Progreso
            </button>
        </Card>
    </div>
);


// --- Main App Component ---

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData>(() => {
    const savedData = localStorage.getItem('aeroLabUserData');
    return savedData ? JSON.parse(savedData) : initialUserData;
  });
  const [view, setView] = useState<View>({ type: 'DASHBOARD' });

  useEffect(() => {
    localStorage.setItem('aeroLabUserData', JSON.stringify(userData));
  }, [userData]);

  const completeLesson = useCallback((lessonId: string, xp: number) => {
    setUserData(prev => {
        if (prev.completedLessons.includes(lessonId)) return prev;
        const newXp = prev.xp + xp;
        return {
            ...prev,
            xp: newXp,
            level: getCurrentLevel(newXp).level,
            completedLessons: [...prev.completedLessons, lessonId],
        };
    });
  }, []);

  const completeQuiz = useCallback((quizId: string, xp: number) => {
    setUserData(prev => {
        if (prev.completedQuizzes.includes(quizId)) return prev;
        const newXp = prev.xp + xp;
        return {
            ...prev,
            xp: newXp,
            level: getCurrentLevel(newXp).level,
            completedQuizzes: [...prev.completedQuizzes, quizId],
        };
    });
  }, []);
  
  const resetProgress = useCallback(() => {
    setUserData(initialUserData);
    setView({ type: 'DASHBOARD' });
  }, []);

  const renderContent = () => {
    switch (view.type) {
      case 'DASHBOARD':
        return <Dashboard userData={userData} setView={setView} />;
      case 'MODULES':
        return <ModuleList setView={setView} userData={userData} />;
      case 'MODULE_DETAIL':
        const module = MODULES.find(m => m.id === view.moduleId);
        return module ? <ModuleDetail module={module} setView={setView} userData={userData} completeQuiz={completeQuiz} /> : <div>Módulo no encontrado</div>;
      case 'LESSON':
        const currentModule = MODULES.find(m => m.id === view.moduleId);
        const lesson = currentModule?.lessons.find(l => l.id === view.lessonId);
        return lesson ? <LessonDetail lesson={lesson} moduleId={view.moduleId} setView={setView} completeLesson={completeLesson} /> : <div>Lección no encontrada</div>;
      case 'SIMULATORS':
        return <Simulators />;
      case 'ACHIEVEMENTS':
        return <Achievements userData={userData} />;
      case 'PROFILE':
        return <Profile resetProgress={resetProgress} />;
      default:
        return <Dashboard userData={userData} setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-black bg-opacity-50" style={{ backgroundImage: 'radial-gradient(circle at top right, rgba(123, 44, 191, 0.1), transparent 40%), radial-gradient(circle at bottom left, rgba(0, 217, 255, 0.1), transparent 40%)'}}>
        <Sidebar setView={setView} currentView={view}/>
        <div className="flex-1 flex flex-col">
            <Header userData={userData} />
            <main className="flex-1 p-8 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    </div>
  );
};

export default App;
