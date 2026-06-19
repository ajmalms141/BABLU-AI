import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    // ── Star particles ────────────────────────────────────────────────────
    const starGeo = new THREE.BufferGeometry()
    const starCount = 300
    const starPositions = new Float32Array(starCount * 3)
    const starSizes = new Float32Array(starCount)
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3]     = (Math.random() - 0.5) * 30
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 20
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 10
      starSizes[i] = Math.random() * 2 + 0.5
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
    starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1))
    const starMat = new THREE.PointsMaterial({
      color: 0xF0F4FF,
      sizeAttenuation: true,
      size: 0.04,
      transparent: true,
      opacity: 0.7,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // ── Floating orbs (large glowing spheres) ─────────────────────────────
    const orbConfigs = [
      { color: 0x7B2FBE, pos: [-4, 2, -3], radius: 0.8, speed: 0.003 },
      { color: 0x00F5FF, pos: [5, -2, -4], radius: 0.5, speed: 0.005 },
      { color: 0x9D4EDD, pos: [0, -4, -5], radius: 0.6, speed: 0.004 },
    ]
    const orbs = orbConfigs.map(cfg => {
      const geo = new THREE.SphereGeometry(cfg.radius, 16, 16)
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        emissive: cfg.color,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.3,
        roughness: 0.1,
        metalness: 0.2,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(...cfg.pos)
      mesh.userData.speed = cfg.speed
      mesh.userData.initialY = cfg.pos[1]
      scene.add(mesh)
      return mesh
    })

    // Ambient + point lights
    const ambientLight = new THREE.AmbientLight(0x7B2FBE, 0.5)
    scene.add(ambientLight)
    const pointLight1 = new THREE.PointLight(0x7B2FBE, 2, 15)
    pointLight1.position.set(-4, 2, 2)
    scene.add(pointLight1)
    const pointLight2 = new THREE.PointLight(0x00F5FF, 1.5, 15)
    pointLight2.position.set(5, -2, 2)
    scene.add(pointLight2)

    // ── Mouse parallax ────────────────────────────────────────────────────
    let mouseX = 0, mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.5
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5
    }
    window.addEventListener('mousemove', onMouseMove)

    // ── Resize handler ────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // ── Animation loop ────────────────────────────────────────────────────
    let animId
    const clock = new THREE.Clock()
    const animate = () => {
      animId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      // Rotate star field slowly
      stars.rotation.y = t * 0.02
      stars.rotation.x = t * 0.005

      // Float orbs
      orbs.forEach((orb, i) => {
        orb.position.y = orb.userData.initialY + Math.sin(t * orb.userData.speed * 300 + i) * 0.4
        orb.rotation.y += orb.userData.speed
      })

      // Camera parallax
      camera.position.x += (mouseX - camera.position.x) * 0.05
      camera.position.y += (-mouseY - camera.position.y) * 0.05
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        width: '100vw',
        height: '100vh',
      }}
    />
  )
}
