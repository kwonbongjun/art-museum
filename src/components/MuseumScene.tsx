import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Box, useGLTF } from "@react-three/drei";
import { Vector3 } from "three";
import { useMuseumStore } from "../hooks/useMuseumStore";

type AssetProps = {
  url: string;
  position?: Vector3 | [number, number, number];
  scale?: Vector3 | [number, number, number];
  name: string;
  onSelect?: (name: string, position: Vector3) => void;
  selected?: boolean;
};

function Asset({
  url,
  position = [0, 0, 0],
  scale = [1, 1, 1],
  name,
  onSelect,
  selected,
}: AssetProps) {
  const gltf = useGLTF(url) as any;
  const meshRef = useRef<any>(null);
  return (
    <primitive
      object={gltf.scene}
      position={position}
      scale={scale}
      ref={meshRef}
      onPointerDown={(e: any) => {
        e.stopPropagation();
        if (onSelect) {
          const pos = meshRef.current?.position || new Vector3(...position);
          onSelect(name, pos.clone());
        }
      }}
      // 선택된 오브젝트에 테두리 효과 (실제 outline 효과는 별도 구현 필요)
    />
  );
}

function CameraController({
  cameraTarget,
  cameraPosition,
  viewMode,
  setViewMode,
  orbitRef,
}: {
  cameraTarget: Vector3 | null;
  cameraPosition: Vector3 | null;
  viewMode: boolean;
  setViewMode: (value: boolean) => void;
  orbitRef: React.RefObject<any>;
}) {
  useFrame(({ camera }) => {
    if (cameraTarget && cameraPosition && viewMode) {
      camera.lookAt(cameraTarget);
      camera.position.lerp(cameraPosition, 0.1);
      if (camera.position.distanceTo(cameraPosition) < 0.1) {
        camera.lookAt(cameraTarget);
        camera.position.copy(cameraPosition); // 목표 위치로 직접 이동
        setViewMode(false);
        if (orbitRef.current) {
          orbitRef.current.target.copy(cameraTarget);
        }
      }
    }
  });
  return null;
}
export default function MuseumScene() {
  const [selected, setSelected] = useState<string | null>(null);
  const [cameraTarget, setCameraTarget] = useState<Vector3 | null>(null);
  const [cameraPosition, setCameraPosition] = useState<Vector3 | null>(null);
  const [viewMode, setViewMode] = useState(false);
  const orbitRef = useRef<any>(null);
  const setSelectedArtwork = useMuseumStore((s) => s.setSelectedArtwork);

  // 오브젝트 클릭 시 카메라가 오브젝트 앞(정면)으로 이동, 선택 상태 전역 저장
  function handleSelect(name: string, position: Vector3) {
    setSelected(name);
    setSelectedArtwork(name);
    // 오브젝트의 앞(정면) 방향으로 카메라 위치 계산 (여기서는 z축 기준, 필요시 오브젝트의 rotation 활용)
    // 작품 앞 3m, 약간 위쪽에서 바라보도록
    const cameraOffset = new Vector3(0, 5, 10); // 앞쪽(z+), 위쪽(y+)
    setCameraTarget(position);
    const cameraPosition = position.clone().add(cameraOffset);
    setCameraPosition(cameraPosition);
    setViewMode(true);
  }

  return (
    <Canvas
      style={{ height: 500, width: "100%" }}
      camera={{ position: [0, 2, 10], fov: 60 }}
    >
      <CameraController
        cameraTarget={cameraTarget}
        cameraPosition={cameraPosition}
        viewMode={viewMode}
        setViewMode={setViewMode}
        orbitRef={orbitRef}
      />
      {/* 기본 조명 */}
      <ambientLight intensity={0.7} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      {/* 박물관 바닥 */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.5, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#e0e0e0" />
      </mesh>

      {/* Asset 배치 */}
      <Asset
        url="/assets/Cow.glb"
        position={[-20, 0, 0]}
        scale={[1.5, 1.5, 1.5]}
        name="Cow"
        onSelect={handleSelect}
        selected={selected === "Cow"}
      />
      <Asset
        url="/assets/Elephant.glb"
        position={[20, 0, 0]}
        scale={[1.5, 1.5, 1.5]}
        name="Elephant"
        onSelect={handleSelect}
        selected={selected === "Elephant"}
      />

      <OrbitControls ref={orbitRef} />
    </Canvas>
  );
}
