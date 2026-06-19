import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeTorus({ size = 160 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(size, size)
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    camera.position.z = 3.5

    // Torus ring
    const geo = new THREE.TorusGeometry(1.1, 0.12, 24, 100)
    const mat = new THREE.MeshStandardMaterial({
      color: 0x7B2FBE,
      emissive: 0x00F5FF,
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.1,
    })
    const torus = new THREE.Mesh(geo, mat)
    scene.add(torus)

    // Second thinner ring (offset)
    const geo2 = new THREE.TorusGeometry(1.35, 0.04, 12, 100)
    const mat2 = new THREE.MeshStandardMaterial({
      color: 0x00F5FF,
      emissive: 0x00F5FF,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.6,
    })
    const torus2 = new THREE.Mesh(geo2, mat2)
    torus2.rotation.x = Math.PI / 4
    scene.add(torus2)

    // Lights
    const ambient = new THREE.AmbientLight(0x7B2FBE, 0.8)
    scene.add(ambient)
    const point = new THREE.PointLight(0x00F5FF, 3, 10)
    point.position.set(2, 2, 3)
    scene.add(point)
    const point2 = new THREE.PointLight(0x7B2FBE, 2, 10)
    point2.position.set(-2, -1, 3)
    scene.add(point2)

    let animId
    const clock = new THREE.Clock()
    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      torus.rotation.x = t * 0.6
      torus.rotation.y = t * 0.4
      torus2.rotation.x = -t * 0.3
      torus2.rotation.z = t * 0.5
      // Pulsing emissive
      mat.emissiveIntensity = 0.3 + Math.sin(t * 2) * 0.2
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      renderer.dispose()
    }
  }, [size])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size, borderRadius: '50%', display: 'block' }}
    />
  )
}
