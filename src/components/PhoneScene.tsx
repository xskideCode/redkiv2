import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

function PhoneModel() {
  const { scene } = useGLTF("/iphone17.glb");
  const rotatingGroup = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    if (rotatingGroup.current) {
      // gentle floating
      const floatRotY = Math.sin(state.clock.elapsedTime * 0.3) * 0.02;

      // flip to back when hovered
      const targetRotY = hovered ? Math.PI - Math.PI / 8 : -Math.PI / 8;

      // smooth ease in and out
      rotatingGroup.current.rotation.y = THREE.MathUtils.lerp(
        rotatingGroup.current.rotation.y,
        targetRotY + floatRotY,
        delta * 6,
      );

      rotatingGroup.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.005;
    }
  });

  return (
    <group scale={42} position={[-1.25, 0.1, 0]}>
      {/* Invisible hit box for stable hovering, NOT inside the rotating group */}
      <mesh
        visible={false}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.2, 0.35, 0.1]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
      
      {/* The actual rotating model */}
      <group ref={rotatingGroup} dispose={null}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function PhoneScene() {
  return (
    <div className="w-full h-full relative flex items-center justify-center">
      
      {/* Ground shadow for the stand */}
      <div className="absolute top-[100%] left-[35%] -translate-x-1/2 -translate-y-1/2 w-[260px] h-[35px] bg-black/20 dark:bg-black/40 blur-xl rounded-[100%] pointer-events-none z-0"></div>
      
      <img src="/stand.png" alt="Stand" className="absolute top-[98%] left-[35%] -translate-x-1/2 -translate-y-1/2 w-[320px] object-contain pointer-events-none z-0 drop-shadow-2xl" />
      
      {/* Phone shadow on the stand */}
      <div className="absolute top-[86%] left-[34%] -translate-x-1/2 -translate-y-1/2 w-[100px] h-[15px] bg-black/30 dark:bg-black/50 blur-md rounded-[100%] pointer-events-none z-0"></div>
      
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} className="relative z-10">
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2.5} />
        <directionalLight position={[-10, -10, -5]} intensity={1} />
        <PhoneModel />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
