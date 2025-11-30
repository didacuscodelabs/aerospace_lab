
import { Module, SectionType, Quiz } from '../types';

export const MODULES: Module[] = [
  {
    id: 'mod_0',
    title: 'Matemáticas para Aeroespacial',
    description: 'Establece las bases matemáticas indispensables para la ingeniería aeroespacial, desde el cálculo vectorial hasta las ecuaciones diferenciales.',
    lessons: [
      {
        id: 'mod_0_les_1',
        title: 'Introducción al Cálculo Vectorial',
        duration: '25 min',
        xp_reward: 50,
        sections: [{ type: SectionType.THEORY, title: 'Conceptos Clave', content: 'El cálculo vectorial es fundamental para describir cantidades que tienen tanto magnitud como dirección, como la velocidad, la fuerza y el campo gravitatorio. Aprenderás sobre vectores, producto escalar, producto vectorial, gradiente, divergencia y rotacional.\n\n$$ \\vec{F} = m\\vec{a} $$' }]
      }
    ]
  },
  {
    id: 'mod_1',
    title: 'Aerodinámica Fundamental',
    description: 'Explora los principios del flujo de aire, la sustentación y la resistencia, y cómo las aeronaves interactúan con la atmósfera.',
    lessons: [
      {
        id: 'mod_1_les_1',
        title: 'Ecuaciones de Navier-Stokes',
        duration: '40 min',
        xp_reward: 100,
        sections: [{ type: SectionType.THEORY, title: 'Introducción', content: 'Las ecuaciones de Navier-Stokes son el conjunto de ecuaciones diferenciales que describen el movimiento de los fluidos. Son esenciales para modelar cualquier fenómeno aerodinámico, aunque su solución analítica es extremadamente rara.\n\n$$ \\rho \\left( \\frac{\\partial \\mathbf{v}}{\\partial t} + \\mathbf{v} \\cdot \\nabla \\mathbf{v} \\right) = -\\nabla p + \\nabla \\cdot \\mathbf{T} + \\mathbf{f} $$' }]
      }
    ]
  },
  {
    id: 'mod_2',
    title: 'Mecánica Orbital Avanzada',
    description: 'Domina las leyes que gobiernan el movimiento de los satélites y las naves espaciales, desde las órbitas keplerianas hasta las complejas transferencias interplanetarias.',
    lessons: [
      {
        id: 'mod_2_les_1',
        title: 'El Problema de los Dos Cuerpos',
        duration: '30 min',
        xp_reward: 75,
        sections: [
          {
            type: SectionType.THEORY,
            title: 'Introducción y Ecuación del Movimiento',
            content: `La mecánica orbital se fundamenta en el **problema de los dos cuerpos**, que describe el movimiento de dos masas puntuales que interactúan únicamente a través de la gravedad. La ley de la gravitación universal de Newton es el punto de partida:\n\n$$ F = G \\frac{M m}{r^2} $$\n\nDonde $G$ es la constante de gravitación universal, $M$ y $m$ son las masas de los dos cuerpos, y $r$ es la distancia entre ellos. Asumiendo que $M \\gg m$ (por ejemplo, un planeta y un satélite), podemos considerar que el cuerpo central $M$ está fijo en el origen de un sistema de referencia inercial. La ecuación vectorial del movimiento para el cuerpo $m$ es:\n\n$$ \\ddot{\\vec{r}} + \\frac{\\mu}{r^3} \\vec{r} = 0 $$\n\nDonde $\\vec{r}$ es el vector de posición del satélite, y $\\mu = G(M+m) \\approx GM$ es el parámetro gravitacional estándar del cuerpo central. Esta es una ecuación diferencial vectorial de segundo orden que, al resolverse, nos da la trayectoria del satélite.`
          },
          {
            type: SectionType.THEORY,
            title: 'Constantes del Movimiento',
            content: `La solución a la ecuación del movimiento revela dos cantidades conservadas importantes:\n\n1.  **Momento angular específico ($\\vec{h}$):**\n    $$ \\vec{h} = \\vec{r} \\times \\vec{v} $$\n    Como $\\vec{h}$ es constante, el movimiento orbital es plano; ocurre en un plano perpendicular a $\\vec{h}$.\n\n2.  **Energía orbital específica ($\\mathcal{E}$):**\n    $$ \\mathcal{E} = \\frac{v^2}{2} - \\frac{\\mu}{r} $$\n    La energía determina la forma de la órbita. Si $\\mathcal{E} < 0$, la órbita es una elipse (cerrada). Si $\\mathcal{E} = 0$, es una parábola. Si $\\mathcal{E} > 0$, es una hipérbola.`
          }
        ]
      },
      {
        id: 'mod_2_les_2',
        title: 'Maniobras de Transferencia de Hohmann',
        duration: '45 min',
        xp_reward: 150,
        sections: [
          {
            type: SectionType.THEORY,
            title: 'Concepto de la Transferencia de Hohmann',
            content: `La **transferencia de Hohmann** es la maniobra orbital más eficiente en términos de combustible para transferir una nave entre dos órbitas circulares y coplanares. Consiste en una órbita de transferencia elíptica que es tangente tanto a la órbita inicial como a la final.\n\nLa maniobra requiere dos impulsos de motor (quemados o 'burns'):\n\n1.  **Primer quemado ($\\Delta v_1$):** Se aplica en la órbita inicial para aumentar la velocidad y entrar en la órbita de transferencia elíptica. Este quemado ocurre en el periapsis de la órbita de transferencia.\n2.  **Segundo quemado ($\\Delta v_2$):** Se aplica al llegar a la órbita final para aumentar nuevamente la velocidad y circularizar la órbita. Este quemado ocurre en el apoapsis de la órbita de transferencia.`
          },
          {
            type: SectionType.EXAMPLE,
            title: 'Cálculo del $\\Delta v$ Total',
            content: `Para una transferencia desde una órbita circular de radio $r_1$ a una de radio $r_2$:\n\n- Velocidad en la órbita circular inicial: $v_1 = \\sqrt{\\frac{\\mu}{r_1}}$\n- Velocidad en el periapsis de la transferencia: $v_{p} = \\sqrt{\\mu \\left( \\frac{2}{r_1} - \\frac{1}{a_t} \\right)}$, donde $a_t = \\frac{r_1 + r_2}{2}$ es el semieje mayor de la elipse de transferencia.\n- Primer quemado: $\\Delta v_1 = v_p - v_1$\n\n- Velocidad en la órbita circular final: $v_2 = \\sqrt{\\frac{\\mu}{r_2}}$\n- Velocidad en el apoapsis de la transferencia: $v_{a} = \\sqrt{\\mu \\left( \\frac{2}{r_2} - \\frac{1}{a_t} \\right)}$\n- Segundo quemado: $\\Delta v_2 = v_2 - v_a$\n\nEl $\\Delta v$ total es la suma: $\\Delta v_{total} = \\Delta v_1 + \\Delta v_2$`
          },
          {
            type: SectionType.SIMULATION,
            title: 'Visualiza la Maniobra',
            content: `Usa nuestro visualizador orbital para planificar y ejecutar una transferencia de Hohmann. Observa cómo cambian los vectores de velocidad y la forma de la órbita con cada quemado.`,
            simulationId: 'orbit_visualizer'
          }
        ]
      },
    ]
  },
  {
    id: 'mod_3',
    title: 'Dinámica de Vehículos Espaciales',
    description: 'Comprende cómo controlar la orientación y actitud de una nave espacial en el vacío del espacio utilizando giroscopios, ruedas de reacción y más.',
    lessons: [
      {
        id: 'mod_3_les_1',
        title: 'Control de Actitud (ADCS)',
        duration: '35 min',
        xp_reward: 80,
        sections: [{ type: SectionType.THEORY, title: 'Fundamentos de ADCS', content: 'Un sistema de determinación y control de actitud (ADCS) es crucial para cualquier misión. Se encarga de medir la orientación actual de la nave y de aplicar torques para alcanzar la orientación deseada, ya sea para apuntar una antena a la Tierra, un telescopio a una estrella, o paneles solares al Sol.' }]
      }
    ]
  },
  {
    id: 'mod_4',
    title: 'Propulsión Química',
    description: 'Descubre los principios de la propulsión de cohetes, desde la ecuación fundamental de Tsiolkovsky hasta el diseño de toberas supersónicas.',
    lessons: [
      {
        id: 'mod_4_les_1',
        title: 'Ecuación del Cohete de Tsiolkovsky',
        duration: '45 min',
        xp_reward: 150,
        sections: [
          {
            type: SectionType.THEORY,
            title: 'La Ecuación Fundamental',
            content: `La **ecuación del cohete de Tsiolkovsky** es la piedra angular de la astronáutica. Relaciona el cambio total de velocidad de un cohete (su $\\Delta v$) con la velocidad de escape de sus gases y su masa inicial y final. Derivada de la conservación del momento, la ecuación es:\n\n$$ \\Delta v = v_e \\ln{\\frac{m_0}{m_f}} $$\n\nDonde:\n- $\\Delta v$ es el cambio máximo de velocidad del vehículo.\n- $v_e$ es la velocidad de escape efectiva de los gases del motor.\n- $m_0$ es la masa inicial total (estructura + propelente).\n- $m_f$ es la masa final (estructura, después de quemar todo el propelente).\n- $\\ln$ es el logaritmo natural.`
          },
          {
            type: SectionType.THEORY,
            title: 'Impulso Específico ($I_{sp}$)',
            content: `La eficiencia de un motor de cohete a menudo se mide por su **impulso específico ($I_{sp}$)**, que es el impulso total entregado por unidad de peso de propelente consumido. Se relaciona con la velocidad de escape mediante:\n\n$$ v_e = I_{sp} \\cdot g_0 $$\n\nDonde $g_0$ es la aceleración estándar de la gravedad en la superficie de la Tierra ($9.80665 \\, m/s^2$). Sustituyendo esto en la ecuación del cohete, obtenemos su forma más común:\n\n$$ \\Delta v = I_{sp} g_0 \\ln{R} $$\n\nDonde $R = \\frac{m_0}{m_f}$ es la **relación de masas**.`
          },
          {
            type: SectionType.EXAMPLE,
            title: 'Implicaciones y Ejemplo',
            content: `La ecuación revela una dura realidad: para obtener un alto $\\Delta v$, necesitamos una relación de masas muy alta (es decir, la mayor parte de la masa del cohete debe ser propelente) y un alto impulso específico.\n\n**Ejemplo:** Un cohete tiene una $m_0 = 2,800,000 \\, kg$, una $m_f = 130,000 \\, kg$, y un motor con $I_{sp} = 450 \\, s$. ¿Cuál es su $\\Delta v$?\n\n1.  Calcular la relación de masas: $R = \\frac{2,800,000}{130,000} \\approx 21.54$\n2.  Aplicar la ecuación: $\\Delta v = 450 \\cdot 9.80665 \\cdot \\ln(21.54) \\approx 4413 \\cdot 3.07 \\approx 13,548 \\, m/s$ o $13.5 \\, km/s$.`
          },
          {
            type: SectionType.SIMULATION,
            title: 'Calcula tu Propio $\\Delta v$',
            content: 'Usa la calculadora de la ecuación del cohete para explorar cómo la relación de masas y el $I_{sp}$ afectan el rendimiento de un cohete. ¿Qué se necesita para llegar a la órbita terrestre baja (LEO), que requiere un $\\Delta v \\approx 9.4 \\, km/s$?',
            simulationId: 'delta_v_calculator'
          }
        ]
      }
    ]
  },
  {
    id: 'mod_5',
    title: 'Propulsión Avanzada',
    description: 'Ve más allá de los cohetes químicos y explora los sistemas de propulsión del futuro, desde motores iónicos hasta conceptos teóricos como el motor de Alcubierre.',
    lessons: [
      {
        id: 'mod_5_les_1',
        title: 'Propulsión Iónica',
        duration: '40 min',
        xp_reward: 120,
        sections: [{ type: SectionType.THEORY, title: 'Motores de Iones y Efecto Hall', content: 'La propulsión eléctrica, como los motores iónicos, ofrece un impulso específico ($I_{sp}$) mucho más alto que la propulsión química, aunque con un empuje muy bajo. Son ideales para misiones de larga duración en el espacio profundo donde la eficiencia del propelente es clave.' }]
      }
    ]
  },
  {
    id: 'mod_6',
    title: 'Estructuras y Materiales',
    description: 'Aprende a diseñar estructuras que soporten las cargas extremas del lanzamiento y los rigores del entorno espacial, seleccionando los materiales más avanzados.',
    lessons: [
      {
        id: 'mod_6_les_1',
        title: 'Cargas de Lanzamiento y Entorno Espacial',
        duration: '35 min',
        xp_reward: 80,
        sections: [
          {
            type: SectionType.THEORY,
            title: 'Cargas Cuasiestáticas',
            content: `Durante el lanzamiento, la estructura de una nave espacial está sujeta a enormes fuerzas. La principal es la **aceleración axial**, que puede alcanzar de 3 a 8 $g$ (veces la gravedad terrestre). Esta fuerza comprime la estructura.\n\nAdicionalmente, las **cargas laterales** debidas a vientos y maniobras del cohete inducen flexión y cizalladura. El diseño estructural debe asegurar que no se produzca pandeo (buckling) bajo estas cargas combinadas.`
          },
          {
            type: SectionType.THEORY,
            title: 'Cargas Dinámicas y Acústicas',
            content: `El entorno de lanzamiento es extremadamente violento desde el punto de vista dinámico:\n\n- **Vibración:** Los motores de cohete y las turbulencias aerodinámicas generan vibraciones de baja y alta frecuencia que pueden excitar los modos de resonancia de los componentes, llevando a fallos por fatiga.\n- **Cargas Acústicas:** La energía sonora de los motores (hasta 150 decibelios) se convierte en presión sobre las superficies de la nave, causando vibraciones de alta frecuencia en paneles y equipos sensibles.\n- **Choque (Shock):** Eventos pirotécnicos como la separación de etapas generan ondas de choque de alta aceleración y corta duración que pueden dañar la aviónica.`
          },
          {
            type: SectionType.EXAMPLE,
            title: 'Selección de Materiales',
            content: `La elección de materiales es un compromiso (trade-off) entre resistencia, rigidez, peso, coste y resistencia al entorno espacial.\n\n- **Aleaciones de Aluminio (Serie 7000):** La opción tradicional. Buena relación resistencia-peso y bajo coste. Susceptibles a la fatiga.\n- **Aleaciones de Titanio:** Excelente resistencia a la corrosión y a altas temperaturas. Más pesado y caro que el aluminio.\n- **Materiales Compuestos (CFRP):** Fibra de carbono en una matriz de polímero. Extraordinaria relación rigidez-peso y resistencia-peso. Permiten diseñar estructuras a medida (anisotropía), pero son caros y complejos de analizar y fabricar.`
          }
        ]
      }
    ]
  },
  {
    id: 'mod_7',
    title: 'Sistemas de Soporte Vital (ECLSS)',
    description: 'Aprende sobre la compleja ingeniería necesaria para mantener a los astronautas vivos y saludables en el hostil entorno del espacio.',
    lessons: [
      {
        id: 'mod_7_les_1',
        title: 'Control Atmosférico',
        duration: '30 min',
        xp_reward: 70,
        sections: [{ type: SectionType.THEORY, title: 'Gestión de O₂ y CO₂', content: 'El sistema ECLSS debe mantener la presión, temperatura y composición del aire dentro de límites estrictos. Esto implica generar oxígeno (generalmente por electrólisis del agua), eliminar el dióxido de carbono exhalado (usando tamices moleculares) y filtrar contaminantes.' }]
      }
    ]
  },
  {
    id: 'mod_8',
    title: 'Aviónica y Comunicaciones',
    description: 'Descubre el "cerebro" y el "sistema nervioso" de una nave espacial, cubriendo la navegación, el procesamiento de datos y la comunicación con la Tierra.',
    lessons: [
      {
        id: 'mod_8_les_1',
        title: 'Sistemas de Navegación Inercial (IMU)',
        duration: '30 min',
        xp_reward: 75,
        sections: [{ type: SectionType.THEORY, title: 'Fundamentos de IMU', content: 'Una Unidad de Medición Inercial (IMU) utiliza acelerómetros y giroscopios para rastrear la posición, velocidad y orientación de un vehículo sin necesidad de referencias externas. Son fundamentales durante el lanzamiento y las maniobras orbitales.' }]
      }
    ]
  },
  {
    id: 'mod_9',
    title: 'Biomecánica en Microgravedad',
    description: 'Analiza los efectos de la microgravedad en el cuerpo humano y las contramedidas necesarias para viajes espaciales de larga duración.',
    lessons: [
      {
        id: 'mod_9_les_1',
        title: 'Adaptación Cardiovascular y Atrofia Muscular',
        duration: '35 min',
        xp_reward: 90,
        sections: [{ type: SectionType.THEORY, title: 'Efectos Fisiológicos', content: 'En microgravedad, los fluidos corporales se desplazan hacia la cabeza, el corazón no tiene que trabajar tan duro, y los músculos y huesos pierden masa al no soportar peso. Se requieren rigurosos regímenes de ejercicio para mitigar estos efectos.' }]
      }
    ]
  },
  {
    id: 'mod_10',
    title: 'Diseño de Misiones',
    description: 'Aprende el proceso de diseñar una misión espacial de principio a fin, equilibrando objetivos científicos, presupuesto, masa y riesgo.',
    lessons: [
      {
        id: 'mod_10_les_1',
        title: 'Metodología SMAD',
        duration: '50 min',
        xp_reward: 200,
        sections: [{ type: SectionType.THEORY, title: 'Análisis y Diseño de Misiones Espaciales', content: 'El libro "Space Mission Analysis and Design" (SMAD) establece una metodología estándar para el diseño de misiones. Cubre todos los aspectos, desde la definición de objetivos y requisitos hasta el diseño detallado de cada subsistema y el análisis de costes y riesgos.' }]
      }
    ]
  },
  {
    id: 'mod_11',
    title: 'Tecnologías Emergentes',
    description: 'Explora las tecnologías de vanguardia que están dando forma al futuro de la exploración y comercialización del espacio.',
    lessons: [
      {
        id: 'mod_11_les_1',
        title: 'CubeSats y SmallSats',
        duration: '25 min',
        xp_reward: 60,
        sections: [{ type: SectionType.THEORY, title: 'La Revolución de los Satélites Pequeños', content: 'Los CubeSats son una clase de nanosatélites estandarizados que han democratizado el acceso al espacio. Su bajo coste y rápido desarrollo permiten a universidades y pequeñas empresas lanzar sus propias misiones, impulsando la innovación en observación de la Tierra, comunicaciones y ciencia.' }]
      }
    ]
  }
];

export const QUIZZES: Record<string, Quiz> = {
  'quiz_mod_2': {
    id: 'quiz_mod_2',
    title: 'Examen de Mecánica Orbital',
    xp_reward: 200,
    questions: [
      {
        question: 'Una energía orbital específica ($\mathcal{E}$) negativa corresponde a qué tipo de órbita?',
        options: ['Hiperbólica', 'Parabólica', 'Elíptica', 'Rectilínea'],
        correctAnswer: 2,
        explanation: 'Las órbitas cerradas (elipses y círculos) tienen energía negativa, lo que significa que el cuerpo está gravitacionalmente ligado.'
      },
      {
        question: 'En una transferencia de Hohmann, ¿dónde se aplica el primer impulso?',
        options: ['En el apoapsis de la órbita de transferencia', 'En el periapsis de la órbita de transferencia', 'A mitad de camino', 'En un punto de Lagrange'],
        correctAnswer: 1,
        explanation: 'El primer impulso ocurre en la órbita inicial, que se convierte en el periapsis de la nueva órbita de transferencia elíptica.'
      }
    ]
  }
};
