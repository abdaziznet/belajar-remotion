import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ThreeCanvas } from '@remotion/three';
import { interpolate, spring } from 'remotion';
import { SPRINGS } from '../animations/presets';
import { COLORS } from '../config/presentation';
import { useMotion } from '../context/MotionContext';

interface SceneProps {
  frame: number;
  fps: number;
}

/**
 * Deterministic 3D sculpture representing "From Vibe Coding to Vibe Content"
 * driven strictly by `frame` (never useFrame), following Remotion 3D best practices.
 */
const VibeToContent3DScene: React.FC<SceneProps> = ({ frame, fps }) => {
  const enterProgress = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SPRINGS.smooth,
  });

  const masterScale = interpolate(enterProgress, [0, 1], [0.45, 1]);
  const floatY = Math.sin(frame * 0.045) * 0.12;

  // Continuous deterministic rotations
  const coreSpinY = frame * 0.018;
  const coreTiltX = Math.sin(frame * 0.03) * 0.16;
  const ring1RotZ = frame * 0.014;
  const ring2RotY = -frame * 0.016;
  const bracketBob = Math.cos(frame * 0.05) * 0.08;

  // Orbiting 3D code cubes & creative sparks
  const orbitAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];

  return (
    <>
      {/* Studio 3-point & accent lighting */}
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 5]} intensity={1.35} color="#FFFFFF" />
      <pointLight position={[-4, 2, 4]} intensity={2.4} color="#7C5CFC" distance={14} />
      <pointLight position={[4, -2, 3.5]} intensity={2.2} color="#00D4FF" distance={14} />
      <pointLight position={[0, 4, -2]} intensity={1.6} color="#A3FFCB" distance={12} />

      <group scale={masterScale} position={[0, floatY, 0]}>
        {/* Central 3D Play Prism (Content Generation Core) */}
        <group rotation={[coreTiltX, coreSpinY, 0]}>
          <mesh rotation={[Math.PI / 2, 0, -Math.PI / 6]}>
            <cylinderGeometry args={[0.88, 0.88, 0.36, 3]} />
            <meshStandardMaterial
              color="#7C5CFC"
              emissive="#4F32D4"
              emissiveIntensity={0.65}
              metalness={0.55}
              roughness={0.22}
            />
          </mesh>

          {/* Inner glowing cyan core */}
          <mesh>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#00D4FF"
              emissiveIntensity={0.95}
              metalness={0.3}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* Outer wireframe crystal cage */}
        <mesh rotation={[frame * 0.008, -frame * 0.012, 0]}>
          <icosahedronGeometry args={[1.58, 0]} />
          <meshStandardMaterial
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Orbital Framework Rings */}
        <mesh rotation={[Math.PI / 3, 0.35, ring1RotZ]}>
          <torusGeometry args={[2.05, 0.036, 16, 72]} />
          <meshStandardMaterial
            color="#7C5CFC"
            emissive="#7C5CFC"
            emissiveIntensity={0.65}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 3.4, ring2RotY, 0.25]}>
          <torusGeometry args={[2.28, 0.028, 16, 72]} />
          <meshStandardMaterial
            color="#00D4FF"
            emissive="#00D4FF"
            emissiveIntensity={0.55}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>

        {/* Stylized 3D Code Bracket "<" on Left */}
        <group position={[-2.25, bracketBob, 0.35]} rotation={[0.1, 0.25, 0]}>
          <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0.68]}>
            <boxGeometry args={[0.62, 0.14, 0.18]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#0095B8"
              emissiveIntensity={0.55}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0, -0.2, 0]} rotation={[0, 0, -0.68]}>
            <boxGeometry args={[0.62, 0.14, 0.18]} />
            <meshStandardMaterial
              color="#00D4FF"
              emissive="#0095B8"
              emissiveIntensity={0.55}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Stylized 3D Code Bracket ">" on Right */}
        <group position={[2.25, -bracketBob, 0.35]} rotation={[0.1, -0.25, 0]}>
          <mesh position={[0, 0.2, 0]} rotation={[0, 0, -0.68]}>
            <boxGeometry args={[0.62, 0.14, 0.18]} />
            <meshStandardMaterial
              color="#A3FFCB"
              emissive="#34D399"
              emissiveIntensity={0.45}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0, -0.2, 0]} rotation={[0, 0, 0.68]}>
            <boxGeometry args={[0.62, 0.14, 0.18]} />
            <meshStandardMaterial
              color="#A3FFCB"
              emissive="#34D399"
              emissiveIntensity={0.45}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* 3 Orbiting Component Cubes / Sparks */}
        {orbitAngles.map((baseAngle, idx) => {
          const angle = baseAngle + frame * 0.022;
          const x = Math.cos(angle) * 2.05;
          const z = Math.sin(angle) * 1.15;
          const y = Math.sin(angle * 2) * 0.55;
          const colors = [COLORS.highlight, COLORS.secondaryAccent, COLORS.primaryAccent];
          const color = colors[idx % colors.length];

          return (
            <mesh
              key={idx}
              position={[x, y, z]}
              rotation={[frame * 0.03 + idx, frame * 0.025, 0]}
            >
              {idx === 0 ? (
                <octahedronGeometry args={[0.2, 0]} />
              ) : (
                <boxGeometry args={[0.26, 0.26, 0.26]} />
              )}
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.7}
                metalness={0.45}
                roughness={0.2}
              />
            </mesh>
          );
        })}
      </group>
    </>
  );
};

interface CanvasBoundaryState {
  hasError: boolean;
}

class ThreeErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  CanvasBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): CanvasBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface VibeToContent3DIconProps {
  remotionWidth?: number;
  remotionHeight?: number;
}

export const VibeToContent3DIcon: React.FC<VibeToContent3DIconProps> = ({
  remotionWidth = 680,
  remotionHeight = 520,
}) => {
  const { frame, fps, mode } = useMotion();

  const fallbackView = (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: COLORS.secondaryAccent,
        fontSize: 16,
      }}
    >
      &lt; VibeToContent 3D /&gt;
    </div>
  );

  if (mode === 'remotion') {
    return (
      <ThreeErrorBoundary fallback={fallbackView}>
        <ThreeCanvas
          width={remotionWidth}
          height={remotionHeight}
          camera={{ position: [0, 0.1, 7.25], fov: 42 }}
          gl={{ alpha: true, antialias: true }}
        >
          <VibeToContent3DScene frame={frame} fps={fps} />
        </ThreeCanvas>
      </ThreeErrorBoundary>
    );
  }

  return (
    <ThreeErrorBoundary fallback={fallbackView}>
      <Canvas
        camera={{ position: [0, 0.1, 7.25], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
        style={{ width: '100%', height: '100%' }}
      >
        <VibeToContent3DScene frame={frame} fps={fps} />
      </Canvas>
    </ThreeErrorBoundary>
  );
};
