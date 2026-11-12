'use client'

import { useRef, Suspense, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Center, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useProductStore } from '@/store/use-product-store'
import { Product } from '@/types/product'

function ProductMesh({ thumbnail }: { thumbnail?: string }) {
  const groupRef = useRef<THREE.Group>(null)

  // استخدام صورة المنتج الحقيقي أو صورة افتراضية
  const textureUrl = thumbnail || 'https://dummyjson.com/icon/heinz/100'
  const texture = useTexture(textureUrl)

  useFrame((state) => {
    if (!groupRef.current) return
    const { x, y } = state.pointer 

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      x * 2.2,
      0.15
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -y * 2.2,
      0.15
    )
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Center>
        <group ref={groupRef}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.8, 2.4, 0.6]} />
            <meshStandardMaterial 
              map={texture} 
              roughness={0.2} 
              metalness={0.1} 
            />
          </mesh>

          <mesh position={[0, 1.35, 0]}>
            <boxGeometry args={[1.85, 0.3, 0.65]} />
            <meshStandardMaterial 
              color="#9333ea" 
              roughness={0.1} 
              metalness={0.8} 
            />
          </mesh>
        </group>
      </Center>
    </Float>
  )
}

export function ProductViewer3D({ initialProduct }: { initialProduct?: Product | null }) {
  const { selectedProduct, setSelectedProduct } = useProductStore()

  // تعيين أول منتج افتراضياً لو مفيش منتج مختار
  useEffect(() => {
    if (!selectedProduct && initialProduct) {
      setSelectedProduct(initialProduct)
    }
  }, [initialProduct, selectedProduct, setSelectedProduct])

  const activeProduct = selectedProduct || initialProduct

  return (
    <div className="w-full h-[480px] md:h-[580px] relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#152C55]/90 via-[#030407] to-purple-950/60 border border-pink-500/30 shadow-2xl backdrop-blur-xl">
      
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={2.0} />
        <directionalLight position={[5, 5, 5]} intensity={2.5} color="#ff80bf" />
        <pointLight position={[-5, -5, -5]} intensity={1.5} color="#1255F8" />
        
        <Suspense fallback={null}>
          <ProductMesh thumbnail={activeProduct?.thumbnail} />
        </Suspense>
      </Canvas>

      {/* شريط معلومات المنتج الحي */}
      <div className="absolute top-4 left-4 right-4 p-4 rounded-2xl bg-black/60 backdrop-blur-md border border-pink-500/30 text-white flex justify-between items-center pointer-events-none">
        <div>
          <span className="text-xs uppercase tracking-widest text-pink-400 font-bold">Pixie Glow Live 3D Showcase</span>
          <h3 className="font-bold text-lg text-pink-100">{activeProduct ? activeProduct.title : 'Interactive Luxury Cosmetic'}</h3>
        </div>
        <span className="px-4 py-2 text-sm rounded-full bg-pink-600 text-white font-black shadow-lg">
          {activeProduct ? `$${activeProduct.price}` : 'Select a Product'}
        </span>
      </div>
    </div>
  )
}