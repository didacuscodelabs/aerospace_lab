
import React, { useState, useMemo } from 'react';
import Card from '../ui/Card';

const OrbitVisualizer: React.FC = () => {
  const [r1, setR1] = useState(150); // Radius of initial orbit in pixels
  const [r2, setR2] = useState(250); // Radius of final orbit in pixels

  const svgSize = 600;
  const center = svgSize / 2;
  const mu = 398600; // Earth's gravitational parameter, for illustrative calcs

  const { transferSemiMajorAxis, v1, vp, v2, va, dv1, dv2, totalDv } = useMemo(() => {
    const scale = 1000; // km per pixel
    const r1_km = r1 * scale;
    const r2_km = r2 * scale;
    
    const a_t = (r1_km + r2_km) / 2;
    const vel1 = Math.sqrt(mu / r1_km);
    const velp = Math.sqrt(mu * (2/r1_km - 1/a_t));
    const deltaV1 = velp - vel1;
    
    const vel2 = Math.sqrt(mu / r2_km);
    const vela = Math.sqrt(mu * (2/r2_km - 1/a_t));
    const deltaV2 = vel2 - vela;

    return {
      transferSemiMajorAxis: a_t / scale,
      v1: vel1, vp: velp, v2: vel2, va: vela,
      dv1: deltaV1, dv2: deltaV2, totalDv: deltaV1 + deltaV2,
    };
  }, [r1, r2]);

  const transferEllipse = {
    cx: center - (transferSemiMajorAxis - r1),
    cy: center,
    rx: transferSemiMajorAxis,
    ry: Math.sqrt(r1 * r2),
  };

  return (
    <Card className="w-full">
      <h3 className="text-2xl font-space-grotesk text-[#00D9FF] mb-4">Visualizador de Transferencia de Hohmann</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex justify-center items-center">
          <svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`}>
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* Central Body (Earth) */}
            <circle cx={center} cy={center} r="20" fill="#00D9FF" filter="url(#glow)" />
            
            {/* Initial Orbit */}
            <circle cx={center} cy={center} r={r1} fill="none" stroke="#7B2CBF" strokeWidth="1" strokeDasharray="5 5" />
            
            {/* Final Orbit */}
            <circle cx={center} cy={center} r={r2} fill="none" stroke="#7B2CBF" strokeWidth="1" />

            {/* Transfer Orbit */}
            <ellipse 
              cx={transferEllipse.cx} 
              cy={transferEllipse.cy} 
              rx={transferEllipse.rx} 
              ry={transferEllipse.ry}
              fill="none" 
              stroke="#FF6B35" 
              strokeWidth="2" 
            />
            
            {/* Spacecraft path animation */}
            <g transform={`rotate(180 ${transferEllipse.cx} ${transferEllipse.cy})`}>
                <ellipse 
                    cx={transferEllipse.cx} 
                    cy={transferEllipse.cy} 
                    rx={transferEllipse.rx} 
                    ry={transferEllipse.ry}
                    fill="none" 
                    stroke="none"
                    id="transferPath"
                />
                <circle r="5" fill="#00FF88">
                    <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
                        <mpath href="#transferPath" />
                    </animateMotion>
                </circle>
            </g>
            
            {/* Burn points */}
            <circle cx={center + r1} cy={center} r="6" fill="#00FF88" stroke="white" strokeWidth="1" />
            <text x={center + r1 + 10} y={center + 5} fill="white" fontSize="12">∆v₁</text>
            <circle cx={center - r2} cy={center} r="6" fill="#00FF88" stroke="white" strokeWidth="1" />
            <text x={center - r2 - 30} y={center + 5} fill="white" fontSize="12">∆v₂</text>
          </svg>
        </div>
        <div className="space-y-6">
            <div>
              <label htmlFor="r1_slider" className="block text-sm font-medium text-[#B0B0B0]">Radio Órbita Inicial (km)</label>
              <input
                id="r1_slider"
                type="range"
                min="50"
                max={center - 50}
                value={r1}
                onChange={(e) => setR1(Math.min(Number(e.target.value), r2 - 20))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <span className="font-jetbrains-mono text-white">{(r1 * 1000 + 6371).toFixed(0)} km</span>
            </div>
            <div>
              <label htmlFor="r2_slider" className="block text-sm font-medium text-[#B0B0B0]">Radio Órbita Final (km)</label>
              <input
                id="r2_slider"
                type="range"
                min="70"
                max={center - 10}
                value={r2}
                onChange={(e) => setR2(Math.max(Number(e.target.value), r1 + 20))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
               <span className="font-jetbrains-mono text-white">{(r2 * 1000 + 6371).toFixed(0)} km</span>
            </div>
            <Card className="bg-[#0A0A1A]/70 text-center">
              <h4 className="text-lg font-space-grotesk text-white">Resultados de la Maniobra</h4>
              <div className="mt-4 space-y-2 text-left">
                <p className="text-[#B0B0B0]">$\\Delta v_1$: <span className="font-jetbrains-mono text-[#00D9FF] float-right">{(dv1*1000).toFixed(2)} m/s</span></p>
                <p className="text-[#B0B0B0]">$\\Delta v_2$: <span className="font-jetbrains-mono text-[#00D9FF] float-right">{(dv2*1000).toFixed(2)} m/s</span></p>
                <hr className="border-white/10 my-2" />
                {/* Fix: Corrected a reference to an undefined variable 'Total'. Changed to 'totalDv' to match the value destructured from the useMemo hook. */}
                <p className="text-white font-bold">$\\Delta v_{Total}$: <span className="font-jetbrains-mono text-[#00FF88] float-right">{(totalDv*1000).toFixed(2)} m/s</span></p>
              </div>
            </Card>
        </div>
      </div>
    </Card>
  );
};

export default OrbitVisualizer;