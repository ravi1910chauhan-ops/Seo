import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Billboard } from '@react-three/drei';
import * as THREE from 'three';

// Technology icons data with colors
const techIcons = [
  { name: 'TypeScript', color: '#3178C6', icon: 'TS' },
  { name: 'JavaScript', color: '#F7DF1E', icon: 'JS' },
  { name: 'React', color: '#61DAFB', icon: '⚛' },
  { name: 'Vue', color: '#4FC08D', icon: 'V' },
  { name: 'Angular', color: '#DD0031', icon: 'A' },
  { name: 'Node.js', color: '#339933', icon: 'N' },
  { name: 'Python', color: '#3776AB', icon: 'Py' },
  { name: 'Docker', color: '#2496ED', icon: 'D' },
  { name: 'Kubernetes', color: '#326CE5', icon: 'K8' },
  { name: 'AWS', color: '#FF9900', icon: 'AWS' },
  { name: 'GraphQL', color: '#E10098', icon: 'GQL' },
  { name: 'MongoDB', color: '#47A248', icon: 'M' },
  { name: 'PostgreSQL', color: '#4169E1', icon: 'PG' },
  { name: 'Redis', color: '#DC382D', icon: 'R' },
  { name: 'Terraform', color: '#7B42BC', icon: 'TF' },
  { name: 'Go', color: '#00ADD8', icon: 'Go' },
  { name: 'Rust', color: '#CE422B', icon: 'Rs' },
  { name: 'Swift', color: '#F05138', icon: 'S' },
  { name: 'Kotlin', color: '#7F52FF', icon: 'Kt' },
  { name: 'Flutter', color: '#02569B', icon: 'F' },
  { name: 'Tailwind', color: '#06B6D4', icon: 'TW' },
  { name: 'Next.js', color: '#000000', icon: 'N' },
  { name: 'Vercel', color: '#000000', icon: '▲' },
  { name: 'GitHub', color: '#181717', icon: 'GH' },
  { name: 'GitLab', color: '#FC6D26', icon: 'GL' },
  { name: 'Jenkins', color: '#D24939', icon: 'J' },
  { name: 'Grafana', color: '#F46800', icon: 'G' },
  { name: 'Prometheus', color: '#E6522C', icon: 'P' },
  { name: 'Elasticsearch', color: '#005571', icon: 'ES' },
  { name: 'Nginx', color: '#009639', icon: 'Nx' },
  { name: 'Linux', color: '#FCC624', icon: 'L' },
  { name: 'Firebase', color: '#FFCA28', icon: 'FB' },
  { name: 'Supabase', color: '#3ECF8E', icon: 'SB' },
  { name: 'Stripe', color: '#635BFF', icon: '$' },
  { name: 'Figma', color: '#F24E1E', icon: 'Fi' },
];

// Fibonacci sphere distribution for even spacing
function fibonacciSphere(samples: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);

  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = phi * i;
    
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    
    points.push(new THREE.Vector3(x * radius, y * radius, z * radius));
  }
  
  return points;
}

interface TechNodeProps {
  position: THREE.Vector3;
  tech: { name: string; color: string; icon: string };
  size: number;
}

function TechNode({ position, tech, size }: TechNodeProps) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating animation
      meshRef.current.position.y = position.y + Math.sin(state.clock.elapsedTime * 0.5 + position.x) * 0.05;
    }
  });

  const isLight = tech.color === '#F7DF1E' || tech.color === '#FCC624' || tech.color === '#FFCA28';

  return (
    <Billboard
      follow={true}
      lockX={false}
      lockY={false}
      lockZ={false}
    >
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.3 : 1}
      >
        <circleGeometry args={[size, 32]} />
        <meshBasicMaterial color={tech.color} transparent opacity={0.9} />
        
        <Html
          center
          style={{
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          <div
            style={{
              color: isLight ? '#000' : '#fff',
              fontSize: `${size * 20}px`,
              fontWeight: 'bold',
              fontFamily: 'system-ui, sans-serif',
              textShadow: isLight ? 'none' : '0 1px 2px rgba(0,0,0,0.5)',
            }}
          >
            {tech.icon}
          </div>
        </Html>
        
        {hovered && (
          <Html
            center
            position={[0, size + 0.3, 0]}
            style={{
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: 'rgba(0,0,0,0.85)',
                color: '#fff',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '14px',
                fontFamily: 'system-ui, sans-serif',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            >
              {tech.name}
            </div>
          </Html>
        )}
      </mesh>
    </Billboard>
  );
}

function CenterLogo() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Billboard>
      <mesh ref={meshRef}>
        <circleGeometry args={[0.6, 32]} />
        <meshBasicMaterial color="#ffffff" />
        <Html center style={{ pointerEvents: 'none' }}>
          <div
            style={{
              color: '#000',
              fontSize: '24px',
              fontWeight: 'bold',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            ▲
          </div>
        </Html>
      </mesh>
    </Billboard>
  );
}

function TechSphere() {
  const groupRef = useRef<THREE.Group>(null);
  
  const nodes = useMemo(() => {
    const positions = fibonacciSphere(techIcons.length, 3.5);
    return techIcons.map((tech, i) => ({
      tech,
      position: positions[i],
      size: 0.25 + Math.random() * 0.2,
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Very slow auto-rotation
      groupRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group ref={groupRef}>
      <CenterLogo />
      {nodes.map((node, i) => (
        <TechNode
          key={i}
          position={node.position}
          tech={node.tech}
          size={node.size}
        />
      ))}
    </group>
  );
}

interface TechOrb3DProps {
  width?: string | number;
  height?: string | number;
  className?: string;
}

export default function TechOrb3D({ 
  width = '100%', 
  height = 500, 
  className = '' 
}: TechOrb3DProps) {
  return (
    <div 
      className={className}
      style={{ 
        width, 
        height, 
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        style={{ cursor: 'grab' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        <TechSphere />
        
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={5}
          maxDistance={12}
          autoRotate={false}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
