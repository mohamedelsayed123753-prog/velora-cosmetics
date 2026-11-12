'use client'

import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  RoundedBox,
} from '@react-three/drei'
import * as THREE from 'three'
import { Product } from '@/types/product'

function MascaraModel() {
  return (
    <group>
      <mesh position={[0, -0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.4, 2.2, 64]} />
        <meshPhysicalMaterial
          color="#21141d"
          roughness={0.2}
          metalness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.39, 1.1, 64]} />
        <meshPhysicalMaterial
          color="#3a2034"
          roughness={0.16}
          metalness={0.68}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0.93, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.405, 0.035, 12, 64]} />
        <meshStandardMaterial color="#d5b16a" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, -1.29, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.38, 0.12, 64]} />
        <meshStandardMaterial color="#d5b16a" metalness={0.75} roughness={0.24} />
      </mesh>
    </group>
  )
}

function EyeshadowPaletteModel() {
  const panColors = [
    '#d8a994', '#7b4656', '#e7c7ae', '#9c6a68',
    '#c28e73', '#694a5c', '#d2b582', '#a65368',
  ]

  return (
    <group>
      <RoundedBox
        args={[2.9, 0.28, 1.95]}
        radius={0.16}
        smoothness={8}
        position={[0, -1.12, 0.25]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#321d2d"
          roughness={0.22}
          metalness={0.42}
          clearcoat={0.9}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.82, 2.05, 0.16]}
        radius={0.16}
        smoothness={8}
        position={[0, 0.34, -0.68]}
        castShadow
      >
        <meshPhysicalMaterial
          color="#392435"
          roughness={0.2}
          metalness={0.55}
          clearcoat={1}
        />
      </RoundedBox>
      <mesh position={[0, 0.34, -0.585]}>
        <planeGeometry args={[2.48, 1.72]} />
        <meshPhysicalMaterial
          color="#d6d3db"
          metalness={0.92}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
      {panColors.map((color, index) => {
        const column = index % 4
        const row = Math.floor(index / 4)
        return (
          <mesh
            key={color}
            position={[-0.98 + column * 0.65, -0.91, -0.12 + row * 0.7]}
            castShadow
          >
            <cylinderGeometry args={[0.25, 0.25, 0.09, 40]} />
            <meshPhysicalMaterial
              color={color}
              roughness={0.32}
              metalness={index % 2 === 0 ? 0.14 : 0.38}
              clearcoat={0.45}
            />
          </mesh>
        )
      })}
      <mesh position={[0, -0.96, 0.25]} castShadow>
        <boxGeometry args={[2.5, 0.035, 0.035]} />
        <meshStandardMaterial color="#d5b16a" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  )
}

function PowderCompactModel() {
  return (
    <group>
      <mesh position={[0, -1.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.18, 1.18, 0.25, 72]} />
        <meshPhysicalMaterial color="#30212c" roughness={0.22} metalness={0.58} clearcoat={1} />
      </mesh>
      <mesh position={[0, -1.065, 0]} castShadow>
        <cylinderGeometry args={[1.08, 1.08, 0.08, 72]} />
        <meshStandardMaterial color="#d7b879" metalness={0.78} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.06, 0]} castShadow>
        <cylinderGeometry args={[1.02, 1.02, 0.14, 72]} />
        <meshPhysicalMaterial color="#d4b69d" roughness={0.66} metalness={0.02} />
      </mesh>
      {Array.from({ length: 5 }, (_, index) => (
        <mesh
          key={index}
          position={[0, -0.982 - index * 0.002, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.2 + index * 0.16, 0.006, 6, 64]} />
          <meshStandardMaterial color="#c6a889" roughness={0.84} />
        </mesh>
      ))}
      <mesh position={[0, 0.47, -0.66]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[1.2, 1.2, 0.18, 72]} />
        <meshPhysicalMaterial color="#d2ad64" roughness={0.2} metalness={0.85} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.47, -0.555]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.035, 72]} />
        <meshPhysicalMaterial
          color="#dedce7"
          metalness={0.94}
          roughness={0.08}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, -0.27, -0.58]} castShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.24, 24]} />
        <meshStandardMaterial color="#d2ad64" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.035, 12, 72]} />
        <meshStandardMaterial color="#e2c47e" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  )
}

function createLipstickBulletGeometry() {
  const geometry = new THREE.CylinderGeometry(0.17, 0.34, 1.35, 48, 1)
  const positions = geometry.attributes.position

  for (let index = 0; index < positions.count; index += 1) {
    const y = positions.getY(index)
    if (y > 0.67) {
      positions.setY(index, y - positions.getX(index) * 0.55)
    }
  }

  geometry.computeVertexNormals()
  return geometry
}

function LipstickModel() {
  const bulletGeometry = useMemo(createLipstickBulletGeometry, [])

  return (
    <group>
      <mesh position={[0, -0.36, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.55, 1.72, 64]} />
        <meshPhysicalMaterial
          color="#24151e"
          roughness={0.16}
          metalness={0.55}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0.57, 0]} castShadow>
        <cylinderGeometry args={[0.47, 0.47, 0.22, 64]} />
        <meshPhysicalMaterial color="#d5b16a" roughness={0.16} metalness={0.9} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.54, 48]} />
        <meshStandardMaterial color="#d8c6a1" metalness={0.84} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.27, 0]} castShadow>
        <primitive object={bulletGeometry} attach="geometry" />
        <meshPhysicalMaterial
          color="#a90d3b"
          roughness={0.14}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
    </group>
  )
}

function NailPolishModel() {
  return (
    <group>
      <RoundedBox
        args={[1.35, 1.7, 0.9]}
        radius={0.24}
        smoothness={10}
        position={[0, -0.2, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#f4dce6"
          roughness={0.08}
          metalness={0}
          transmission={0.88}
          thickness={0.7}
          clearcoat={1}
        />
      </RoundedBox>
      <RoundedBox
        args={[1.1, 1.15, 0.67]}
        radius={0.16}
        smoothness={8}
        position={[0, -0.43, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color="#d51f63"
          roughness={0.18}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </RoundedBox>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.31, 0.34, 0.22, 48]} />
        <meshStandardMaterial color="#c7a364" metalness={0.82} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.29, 0.3, 1.18, 48]} />
        <meshPhysicalMaterial color="#171519" roughness={0.38} metalness={0.18} clearcoat={0.45} />
      </mesh>
      <mesh position={[0, 0.81, 0]} castShadow>
        <cylinderGeometry args={[0.29, 0.29, 0.08, 48]} />
        <meshStandardMaterial color="#d3b16d" metalness={0.9} roughness={0.18} />
      </mesh>
    </group>
  )
}

function FragranceModel() {
  return (
    <group>
      <RoundedBox
        args={[1.9, 2.05, 0.92]}
        radius={0.22}
        smoothness={12}
        position={[0, -0.12, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#f4d7e4"
          roughness={0.06}
          metalness={0}
          transmission={0.9}
          thickness={0.8}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </RoundedBox>
      <RoundedBox
        args={[1.62, 1.12, 0.68]}
        radius={0.14}
        smoothness={8}
        position={[0, -0.49, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color="#bd4771"
          roughness={0.14}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </RoundedBox>
      <mesh position={[0, 1.02, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.38, 0.34, 48]} />
        <meshPhysicalMaterial color="#e5c27b" roughness={0.18} metalness={0.88} clearcoat={1} />
      </mesh>
      <mesh position={[0.2, 1.28, 0.03]} castShadow>
        <cylinderGeometry args={[0.095, 0.095, 0.22, 24]} />
        <meshStandardMaterial color="#d7d4da" metalness={0.82} roughness={0.16} />
      </mesh>
      <mesh position={[0.2, 1.4, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.065, 0.22, 24]} />
        <meshStandardMaterial color="#c6c3ca" metalness={0.72} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.62, 0]} castShadow>
        <cylinderGeometry args={[0.43, 0.38, 0.18, 8]} />
        <meshStandardMaterial color="#d2ad64" metalness={0.9} roughness={0.16} />
      </mesh>
      <RoundedBox
        args={[0.84, 0.82, 0.84]}
        radius={0.12}
        smoothness={6}
        position={[0, 2.12, 0]}
        castShadow
      >
        <meshPhysicalMaterial
          color="#f0e2e8"
          roughness={0.08}
          metalness={0.18}
          transmission={0.35}
          thickness={0.6}
          clearcoat={1}
        />
      </RoundedBox>
      <mesh position={[0, 1.72, 0]} castShadow>
        <cylinderGeometry args={[0.44, 0.44, 0.08, 8]} />
        <meshStandardMaterial color="#caa45e" metalness={0.9} roughness={0.18} />
      </mesh>
    </group>
  )
}

function DefaultSerumJarModel({ product }: { product: Product }) {
  const labelColors = ['#b94c75', '#9c6a83', '#bf9255', '#637d77', '#8667a0']
  const brand = product.brand || product.category || product.title
  const brandColorIndex = Array.from(brand).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  ) % labelColors.length
  const labelColor = labelColors[brandColorIndex]

  return (
    <group>
      <mesh position={[0, -0.32, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.86, 1.55, 64]} />
        <meshPhysicalMaterial
          color="#f0dce3"
          roughness={0.16}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, -0.31, 0]} castShadow>
        <cylinderGeometry args={[0.795, 0.795, 0.38, 64]} />
        <meshStandardMaterial color={labelColor} roughness={0.28} metalness={0.16} />
      </mesh>
      <mesh position={[0, 0.53, 0]} castShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.18, 64]} />
        <meshStandardMaterial color="#d6b66f" metalness={0.88} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.78, 0.78, 0.68, 64]} />
        <meshPhysicalMaterial
          color="#272029"
          roughness={0.2}
          metalness={0.62}
          clearcoat={1}
          clearcoatRoughness={0.12}
        />
      </mesh>
      <mesh position={[0, 1.3, 0]} castShadow>
        <torusGeometry args={[0.75, 0.025, 12, 64]} />
        <meshStandardMaterial color="#e4c47d" metalness={0.9} roughness={0.16} />
      </mesh>
    </group>
  )
}

function ProductModel({ product }: { product: Product }) {
  const title = product.title.toLowerCase()
  const category = product.category.toLowerCase()

  if (title.includes('mascara') || title.includes('lash')) {
    return (
      <group scale={0.9}>
        <MascaraModel />
      </group>
    )
  }
  if (title.includes('eyeshadow') || title.includes('palette')) {
    return (
      <group scale={1.12}>
        <EyeshadowPaletteModel />
      </group>
    )
  }
  if (title.includes('powder') || title.includes('canister') || title.includes('compact')) {
    return (
      <group scale={0.95}>
        <PowderCompactModel />
      </group>
    )
  }
  if (title.includes('lipstick') || title.includes('lip')) {
    return (
      <group scale={0.92}>
        <LipstickModel />
      </group>
    )
  }
  if (
    title.includes('nail') ||
    title.includes('polish') ||
    category.includes('nail') ||
    category.includes('polish')
  ) {
    return (
      <group scale={0.96}>
        <NailPolishModel />
      </group>
    )
  }
  if (
    category.includes('fragrance') ||
    ['perfume', 'eau de', 'parfum', 'scent', 'ck', 'chanel', 'dior', 'gucci', 'dolce']
      .some((keyword) => title.includes(keyword))
  ) {
    return (
      <group scale={0.78}>
        <FragranceModel />
      </group>
    )
  }
  return (
    <group scale={1.08}>
      <DefaultSerumJarModel product={product} />
    </group>
  )
}

function ProductRig({
  product,
  pointerPosition,
}: {
  product: Product
  pointerPosition: React.RefObject<{ x: number; y: number }>
}) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return

    const targetRotationY = pointerPosition.current.x * Math.PI
    const targetRotationX = pointerPosition.current.y * 0.65
    const easing = 1 - Math.exp(-delta * 6)

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotationY, easing)
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotationX, easing)
  })

  return (
    <Float speed={1.2} rotationIntensity={0} floatIntensity={0.08}>
      <group ref={groupRef}>
        <Center>
          <ProductModel product={product} />
        </Center>
      </group>
    </Float>
  )
}

export function ProductViewer3D({ product }: { product: Product }) {
  const pointerPosition = useRef({ x: 0, y: 0 })

  return (
    <div
      className="relative h-[480px] w-full cursor-pointer overflow-hidden md:h-[580px]"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        pointerPosition.current.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
        pointerPosition.current.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1
      }}
      onPointerLeave={() => {
        pointerPosition.current.x = 0
        pointerPosition.current.y = 0
      }}
    >
      <Canvas
        shadows
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x000000, 0)
          scene.background = null
        }}
        camera={{ position: [0, 0, 6.2], fov: 35 }}
      >
        <ambientLight intensity={0.55} />
        <hemisphereLight args={['#fff2e8', '#493747', 1.1]} />
        <directionalLight
          castShadow
          position={[4, 6, 5]}
          intensity={2.2}
          color="#fff1e6"
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0001}
        />
        <pointLight position={[-4, 1, 3]} intensity={1.2} color="#ffc1dc" />
        <pointLight position={[3, 2, -4]} intensity={1.8} color="#d8c5ff" />

        <Suspense fallback={null}>
          <Environment preset="studio" background={false} />
          <ProductRig product={product} pointerPosition={pointerPosition} />
          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.22}
            scale={4}
            blur={2.5}
            far={3}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
