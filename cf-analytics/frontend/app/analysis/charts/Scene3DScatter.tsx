'use client';
import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SCATTER_FALLBACK } from '@/lib/api';

const RANK_COLORS: Record<string, string> = {
  'newbie': '#808080', 'pupil': '#22c55e', 'specialist': '#06b6d4',
  'expert': '#3b82f6', 'candidate master': '#a855f7', 'master': '#f97316',
  'legendary grandmaster': '#fbbf24', 'grandmaster': '#ef4444',
};

function DataPoints({ data, hoveredIdx, setHoveredIdx }: { data: any[]; hoveredIdx: number | null; setHoveredIdx: (i: number | null) => void }) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (mesh && i !== hoveredIdx) {
        mesh.rotation.y = t * 0.3 + i;
      }
    });
  });

  return (
    <>
      {data.map((d, i) => {
        const color = RANK_COLORS[d.rank?.toLowerCase?.()] || '#8b5cf6';
        const isHovered = hoveredIdx === i;
        return (
          <mesh
            key={i}
            ref={el => { meshRefs.current[i] = el; }}
            position={[d.nx * 8 - 4, d.ny * 8 - 4, d.nz * 8 - 4]}
            scale={isHovered ? 1.8 : 1}
            onPointerEnter={() => setHoveredIdx(i)}
            onPointerLeave={() => setHoveredIdx(null)}
          >
            <sphereGeometry args={[0.12 + d.nz * 0.08, 12, 12]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={isHovered ? 1.5 : 0.4}
              transparent
              opacity={isHovered ? 1 : 0.8}
            />
            {isHovered && (
              <Html distanceFactor={10}>
                <div className="glass-dark text-xs rounded-lg p-2 border border-white/10 pointer-events-none whitespace-nowrap">
                  <div className="text-purple-300 font-bold">@{d.handle}</div>
                  <div className="text-gray-400">Rating: <span className="text-white">{d.rating}</span></div>
                  <div className="text-gray-400">Contests: <span className="text-white">{d.contest_count}</span></div>
                </div>
              </Html>
            )}
          </mesh>
        );
      })}
    </>
  );
}

function AxisLines() {
  return (
    <>
      {/* X axis */}
      <mesh position={[0, -4, -4]}>
        <boxGeometry args={[8, 0.02, 0.02]} />
        <meshStandardMaterial color="#8b5cf6" opacity={0.4} transparent />
      </mesh>
      {/* Y axis */}
      <mesh position={[-4, 0, -4]}>
        <boxGeometry args={[0.02, 8, 0.02]} />
        <meshStandardMaterial color="#06b6d4" opacity={0.4} transparent />
      </mesh>
      {/* Z axis */}
      <mesh position={[-4, -4, 0]}>
        <boxGeometry args={[0.02, 0.02, 8]} />
        <meshStandardMaterial color="#f97316" opacity={0.4} transparent />
      </mesh>
      <Text position={[4.5, -4.3, -4]} fontSize={0.3} color="#8b5cf6">Contests</Text>
      <Text position={[-4.3, 4.5, -4]} fontSize={0.3} color="#06b6d4">Difficulty</Text>
      <Text position={[-4.3, -4.3, 4.5]} fontSize={0.3} color="#f97316">Problems</Text>
    </>
  );
}

export default function Scene3DScatter({ rankFilter }: { rankFilter: string }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const raw = SCATTER_FALLBACK;
  const filtered = rankFilter === 'all' ? raw : raw.filter(d => d.rank?.toLowerCase() === rankFilter.toLowerCase());

  const maxContest = Math.max(...filtered.map(d => d.contest_count), 1);
  const maxDiff = Math.max(...filtered.map(d => d.avg_difficulty), 1);
  const maxProbs = Math.max(...filtered.map(d => d.total_problems_solved), 1);

  const data = useMemo(() => filtered.map(d => ({
    ...d,
    nx: d.contest_count / maxContest,
    ny: d.avg_difficulty / maxDiff,
    nz: d.total_problems_solved / maxProbs,
  })), [filtered.length, rankFilter]);

  return (
    <div className="h-96 rounded-xl overflow-hidden" style={{ background: 'rgba(3,7,18,0.8)' }}>
      <Canvas camera={{ position: [12, 8, 12], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
        <pointLight position={[-10, -10, 5]} intensity={0.6} color="#06b6d4" />
        <AxisLines />
        <DataPoints data={data} hoveredIdx={hoveredIdx} setHoveredIdx={setHoveredIdx} />
        <OrbitControls enablePan autoRotate autoRotateSpeed={0.5} minDistance={8} maxDistance={25} />
        <fog attach="fog" args={['#030712', 20, 40]} />
      </Canvas>
      <div className="absolute bottom-4 left-4 text-xs text-gray-500">🖱️ Drag to rotate • Scroll to zoom • Hover points for details</div>
    </div>
  );
}
