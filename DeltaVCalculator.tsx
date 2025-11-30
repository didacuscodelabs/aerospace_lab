
import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import KatexRenderer from '../KatexRenderer';
import { G0 } from '../../constants';

const DeltaVCalculator: React.FC = () => {
  const [m0, setM0] = useState<number>(2800000); // Initial Mass (kg) - e.g., Saturn V
  const [mf, setMf] = useState<number>(130000);  // Final Mass (kg)
  const [isp, setIsp] = useState<number>(450);   // Specific Impulse (s)

  const { deltaV, massRatio } = useMemo(() => {
    if (m0 <= mf || mf <= 0) {
      return { deltaV: 0, massRatio: 0 };
    }
    const R = m0 / mf;
    const dv = isp * G0 * Math.log(R);
    return { deltaV: dv, massRatio: R };
  }, [m0, mf, isp]);

  const chartData = useMemo(() => {
    const data = [];
    if (m0 > mf && mf > 0) {
      for (let i = 1; i <= 10; i++) {
        const currentMf = m0 - (m0 - mf) * (i / 10);
        const R = m0 / currentMf;
        const dv = isp * G0 * Math.log(R);
        data.push({
          propellantUsed: (1 - (currentMf / m0)) * 100,
          deltaV: dv,
        });
      }
    }
    return data;
  }, [m0, mf, isp]);

  return (
    <Card className="w-full">
      <h3 className="text-2xl font-space-grotesk text-[#00D9FF] mb-4">Calculadora de Ecuación de Cohete (Tsiolkovsky)</h3>
      <div className="mb-6">
        <KatexRenderer content="$$ \Delta v = I_{sp} g_0 \ln{\frac{m_0}{m_f}} $$" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Inputs */}
        <div className="space-y-6">
          <div>
            <label htmlFor="m0" className="block text-sm font-medium text-[#B0B0B0]">Masa Inicial ($m_0$) [kg]</label>
            <input
              id="m0"
              type="number"
              value={m0}
              onChange={(e) => setM0(Number(e.target.value))}
              className="mt-1 block w-full bg-[#0A0A1A] border border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-[#00D9FF] focus:border-[#00D9FF] sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="mf" className="block text-sm font-medium text-[#B0B0B0]">Masa Final ($m_f$) [kg]</label>
            <input
              id="mf"
              type="number"
              value={mf}
              onChange={(e) => setMf(Number(e.target.value))}
              className="mt-1 block w-full bg-[#0A0A1A] border border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-[#00D9FF] focus:border-[#00D9FF] sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="isp" className="block text-sm font-medium text-[#B0B0B0]">Impulso Específico ($I_{sp}$) [s]</label>
            <input
              id="isp"
              type="number"
              value={isp}
              onChange={(e) => setIsp(Number(e.target.value))}
              className="mt-1 block w-full bg-[#0A0A1A] border border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-[#00D9FF] focus:border-[#00D9FF] sm:text-sm"
            />
          </div>
        </div>

        {/* Outputs */}
        <div className="flex flex-col justify-center items-center bg-[#0A0A1A] p-6 rounded-lg border border-dashed border-[#7B2CBF]">
          <h4 className="text-lg text-[#B0B0B0] font-space-grotesk">Resultados</h4>
          <div className="text-center mt-4">
            <p className="text-sm text-white">Relación de Masas (R)</p>
            <p className="text-3xl font-bold font-jetbrains-mono text-[#FF6B35]">{massRatio.toFixed(2)}</p>
          </div>
          <div className="text-center mt-6">
            <p className="text-sm text-white">Delta-V ($\Delta v$)</p>
            <p className="text-5xl font-bold font-jetbrains-mono text-[#00FF88]">{deltaV > 0 ? (deltaV / 1000).toFixed(2) : '0.00'}</p>
            <p className="text-lg text-[#B0B0B0]">km/s</p>
          </div>
        </div>
      </div>
      
      {/* Chart */}
      <div className="mt-8">
        <h4 className="text-xl font-space-grotesk text-white mb-4">$\Delta v$ vs. % de Propelente Usado</h4>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
              <XAxis dataKey="propellantUsed" unit="%" stroke="#B0B0B0" />
              {/* Fix: Corrected the YAxis unit to be a valid string literal instead of an undefined variable. */}
              <YAxis unit=" m/s" stroke="#B0B0B0" />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: '#1A1A2E', 
                  border: '1px solid #7B2CBF', 
                  color: '#FFFFFF'
                }}
                labelStyle={{ color: '#B0B0B0' }}
              />
              <Legend wrapperStyle={{ color: '#FFFFFF' }}/>
              <Line type="monotone" dataKey="deltaV" name="Delta-V" stroke="#00D9FF" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  );
};

export default DeltaVCalculator;