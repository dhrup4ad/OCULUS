import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { BeltViewMode } from '../../types/oculus';

interface OculusBelt3DProps {
  variant: 'hero' | 'studio';
  viewMode?: BeltViewMode;
  selectedComponentId?: string | null;
  onSelectComponent?: (id: string) => void;
  className?: string;
}

interface FloatingLabel {
  id: string;
  title: string;
  spec: string;
  anchorLocal: THREE.Vector3;
  screenX: number;
  screenY: number;
  visible: boolean;
}

const CAMERA_TARGETS: Record<
  BeltViewMode,
  { yaw: number; pitch: number; distance: number; explode: number }
> = {
  front: { yaw: 0.25, pitch: 0.34, distance: 5.5, explode: 0 },
  rear: { yaw: Math.PI + 0.18, pitch: 0.36, distance: 5.5, explode: 0 },
  side: { yaw: Math.PI * 0.5, pitch: 0.28, distance: 5.7, explode: 0 },
  exploded: { yaw: 0.58, pitch: 0.52, distance: 6.3, explode: 1 },
};

const SECTOR_ANGLES_RAD = [0, 1, 2, 3, 4, 5].map((i) => (i * Math.PI) / 3);

function beltPoint(angleRad: number, radiusX: number, radiusZ: number, y = 0) {
  // 0 rad = Front (+Z), clockwise when viewed from top: X = sin(a), Z = cos(a)
  return new THREE.Vector3(Math.sin(angleRad) * radiusX, y, Math.cos(angleRad) * radiusZ);
}

/**
 * Generates an elliptical ring prism mesh (outer shell, padded liner, or cable channel)
 * so the OCULUS wearable belt has realistic ergonomic waist proportions instead of a circular torus.
 */
function createEllipticalBandGeometry(
  rx: number,
  rz: number,
  thickness: number,
  height: number,
  segments = 96
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const x = Math.sin(theta) * (rx + thickness * 0.5);
    const y = Math.cos(theta) * (rz + thickness * 0.5);
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }

  const hole = new THREE.Path();
  for (let i = segments; i >= 0; i--) {
    const theta = (i / segments) * Math.PI * 2;
    const x = Math.sin(theta) * (rx - thickness * 0.5);
    const y = Math.cos(theta) * (rz - thickness * 0.5);
    if (i === segments) hole.moveTo(x, y);
    else hole.lineTo(x, y);
  }
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.025,
    bevelSegments: 3,
    curveSegments: segments,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -height / 2, 0);
  geo.computeVertexNormals();
  return geo;
}

function checkWebGLSupport(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

export function OculusBelt3D({
  variant,
  viewMode = 'front',
  selectedComponentId = null,
  onSelectComponent,
  className = '',
}: OculusBelt3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(() => !checkWebGLSupport());
  const [labels, setLabels] = useState<FloatingLabel[]>([
    {
      id: 'sensors',
      title: 'VL53L5CX ToF Array',
      spec: '6 × 8×8 DEPTH ZONES',
      anchorLocal: beltPoint(Math.PI / 3, 1.85, 1.48, 0.06),
      screenX: 0,
      screenY: 0,
      visible: false,
    },
    {
      id: 'enclosure',
      title: 'Pico 2 W + TCA9548A',
      spec: 'I²C MUX + WIRELESS MCU',
      anchorLocal: beltPoint(Math.PI, 1.88, 1.5, 0.12),
      screenX: 0,
      screenY: 0,
      visible: false,
    },
    {
      id: 'motors',
      title: '6 × Coin Vibration Motors',
      spec: 'DIRECTIONAL HAPTICS',
      anchorLocal: beltPoint((5 * Math.PI) / 3, 1.62, 1.24, 0.0),
      screenX: 0,
      screenY: 0,
      visible: false,
    },
    {
      id: 'fastening',
      title: 'Front Clasp Assembly',
      spec: 'TACTILE MAGNETIC LATCH',
      anchorLocal: beltPoint(0, 1.88, 1.5, 0.02),
      screenX: 0,
      screenY: 0,
      visible: false,
    },
  ]);

  const targetStateRef = useRef({
    yaw: variant === 'hero' ? 0.55 : CAMERA_TARGETS[viewMode].yaw,
    pitch: variant === 'hero' ? 0.42 : CAMERA_TARGETS[viewMode].pitch,
    distance: variant === 'hero' ? 5.6 : CAMERA_TARGETS[viewMode].distance,
    explode: variant === 'hero' ? 0 : CAMERA_TARGETS[viewMode].explode,
    selectedComponentId,
  });

  useEffect(() => {
    if (variant === 'studio') {
      const cfg = CAMERA_TARGETS[viewMode];
      targetStateRef.current.yaw = cfg.yaw;
      targetStateRef.current.pitch = cfg.pitch;
      targetStateRef.current.distance = cfg.distance;
      targetStateRef.current.explode = cfg.explode;
    }
    targetStateRef.current.selectedComponentId = selectedComponentId;
  }, [variant, viewMode, selectedComponentId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglUnavailable) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 460, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.maxWidth = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.cursor = 'grab';

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      36,
      (container.clientWidth || 640) / (container.clientHeight || 460),
      0.1,
      50
    );

    // Lighting — studio hardware exhibition rig
    const ambient = new THREE.AmbientLight('#8fb4e8', 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#f5f7fa', 2.4);
    keyLight.position.set(4.5, 6.5, 5.5);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight('#54ddf0', 2.2);
    rimCyan.position.set(-5.0, 2.5, -4.0);
    scene.add(rimCyan);

    const fillBlue = new THREE.PointLight('#438cff', 4.5, 16);
    fillBlue.position.set(2.5, -2.5, 3.5);
    scene.add(fillBlue);

    const topRim = new THREE.DirectionalLight('#9cc2ff', 1.2);
    topRim.position.set(0, 7, -3);
    scene.add(topRim);

    const beltRoot = new THREE.Group();
    scene.add(beltRoot);

    // Shared PBR materials
    const matteShellMat = new THREE.MeshStandardMaterial({
      color: '#171c26',
      roughness: 0.62,
      metalness: 0.28,
    });
    const trimMetalMat = new THREE.MeshStandardMaterial({
      color: '#2d3748',
      roughness: 0.28,
      metalness: 0.85,
    });
    const paddingMat = new THREE.MeshStandardMaterial({
      color: '#10151f',
      roughness: 0.88,
      metalness: 0.08,
    });
    const cableMat = new THREE.MeshStandardMaterial({
      color: '#1b3556',
      emissive: '#438cff',
      emissiveIntensity: 0.55,
      roughness: 0.4,
      metalness: 0.5,
    });
    const sensorHousingMat = new THREE.MeshStandardMaterial({
      color: '#202938',
      roughness: 0.35,
      metalness: 0.75,
    });
    const sensorWindowMat = new THREE.MeshStandardMaterial({
      color: '#05080e',
      emissive: '#54ddf0',
      emissiveIntensity: 0.38,
      roughness: 0.12,
      metalness: 0.9,
    });
    const motorCopperMat = new THREE.MeshStandardMaterial({
      color: '#c9935b',
      emissive: '#438cff',
      emissiveIntensity: 0.12,
      roughness: 0.32,
      metalness: 0.88,
    });
    const pcbMat = new THREE.MeshStandardMaterial({
      color: '#0f3d2e',
      roughness: 0.42,
      metalness: 0.3,
    });
    const acrylicLidMat = new THREE.MeshPhysicalMaterial({
      color: '#182436',
      transparent: true,
      opacity: 0.46,
      roughness: 0.15,
      metalness: 0.1,
    });

    const rx = 1.72;
    const rz = 1.34;

    // 1. Outer matte belt shell
    const outerShell = new THREE.Mesh(
      createEllipticalBandGeometry(rx, rz, 0.14, 0.44),
      matteShellMat
    );
    outerShell.userData.componentId = 'shell';
    beltRoot.add(outerShell);

    // Subtle accent chamfer rails top & bottom
    const upperTrim = new THREE.Mesh(
      createEllipticalBandGeometry(rx + 0.02, rz + 0.02, 0.025, 0.03),
      trimMetalMat
    );
    upperTrim.position.y = 0.22;
    outerShell.add(upperTrim);

    // 2. Padded inner comfort lining
    const paddingGroup = new THREE.Group();
    const paddedLiner = new THREE.Mesh(
      createEllipticalBandGeometry(rx - 0.12, rz - 0.12, 0.09, 0.48),
      paddingMat
    );
    paddedLiner.userData.componentId = 'padding';
    paddingGroup.add(paddedLiner);
    beltRoot.add(paddingGroup);

    // 3. Internal cable management harness
    const cablingGroup = new THREE.Group();
    const cableRing = new THREE.Mesh(
      createEllipticalBandGeometry(rx - 0.03, rz - 0.03, 0.028, 0.055),
      cableMat
    );
    cableRing.userData.componentId = 'cabling';
    cablingGroup.add(cableRing);
    beltRoot.add(cablingGroup);

    // 4. Front adjustable fastening clasp
    const fasteningGroup = new THREE.Group();
    const claspBasePos = beltPoint(0, rx + 0.09, rz + 0.09, 0);
    const claspMain = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.46, 0.13),
      trimMetalMat
    );
    claspMain.position.copy(claspBasePos);
    claspMain.userData.componentId = 'fastening';
    fasteningGroup.add(claspMain);

    const claspInset = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.18, 0.15),
      new THREE.MeshStandardMaterial({
        color: '#0b1017',
        emissive: '#54ddf0',
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.7,
      })
    );
    claspInset.position.copy(claspBasePos).add(new THREE.Vector3(0, 0, 0.01));
    claspInset.userData.componentId = 'fastening';
    fasteningGroup.add(claspInset);
    beltRoot.add(fasteningGroup);

    // 5. Rear electronic enclosure (Pico 2 W + TCA9548A housing)
    const enclosureGroup = new THREE.Group();
    const encBasePos = beltPoint(Math.PI, rx + 0.11, rz + 0.11, 0);
    enclosureGroup.position.copy(encBasePos);

    const encHousing = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.48, 0.22),
      sensorHousingMat
    );
    encHousing.userData.componentId = 'enclosure';
    enclosureGroup.add(encHousing);

    const picoBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.22, 0.04),
      pcbMat
    );
    picoBoard.position.set(-0.1, 0.04, -0.05);
    enclosureGroup.add(picoBoard);

    const muxBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.2, 0.18, 0.04),
      new THREE.MeshStandardMaterial({
        color: '#1b3b6f',
        roughness: 0.35,
        metalness: 0.45,
      })
    );
    muxBoard.position.set(0.24, -0.03, -0.05);
    enclosureGroup.add(muxBoard);

    const statusLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 16, 16),
      new THREE.MeshStandardMaterial({
        color: '#54ddf0',
        emissive: '#54ddf0',
        emissiveIntensity: 2.2,
      })
    );
    statusLed.position.set(0.32, 0.14, -0.11);
    enclosureGroup.add(statusLed);

    const acrylicCover = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.4, 0.03),
      acrylicLidMat
    );
    acrylicCover.position.set(0, 0, -0.11);
    acrylicCover.userData.componentId = 'enclosure';
    enclosureGroup.add(acrylicCover);
    beltRoot.add(enclosureGroup);

    // 6. Six VL53L5CX ToF sensor pods + scanning FOV arcs
    const sensorGroups: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      normal: THREE.Vector3;
      lensMat: THREE.MeshStandardMaterial;
      arcMesh: THREE.Mesh;
    }[] = [];

    // 7. Six internal coin vibration motor pods
    const motorGroups: {
      group: THREE.Group;
      basePos: THREE.Vector3;
      normal: THREE.Vector3;
      mat: THREE.MeshStandardMaterial;
    }[] = [];

    SECTOR_ANGLES_RAD.forEach((angle, idx) => {
      // Sensor pod on outer perimeter (skip front clasp overlap visually by offsetting Front ToF slightly above clasp)
      const yOffset = idx === 0 ? 0.14 : 0;
      const basePos = beltPoint(angle, rx + 0.09, rz + 0.09, yOffset);
      const normal = new THREE.Vector3(Math.sin(angle), 0, Math.cos(angle)).normalize();

      const podGroup = new THREE.Group();
      podGroup.position.copy(basePos);
      podGroup.lookAt(basePos.clone().add(normal));

      const podBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.19, 0.09),
        sensorHousingMat
      );
      podBody.userData.componentId = 'sensors';
      podGroup.add(podBody);

      const podLensMat = sensorWindowMat.clone();
      const podLens = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.1, 0.025),
        podLensMat
      );
      podLens.position.set(0, 0, 0.045);
      podLens.userData.componentId = 'sensors';
      podGroup.add(podLens);

      // Subtle translucent FOV scanning wedge pointing STRICTLY OUTWARD (+Z local)
      const fovHalf = 0.36;
      const fovInner = 0.06;
      const fovOuter = 1.08;
      const arcGeo = new THREE.RingGeometry(
        fovInner,
        fovOuter,
        28,
        1,
        -fovHalf,
        fovHalf * 2
      );
      arcGeo.rotateX(-Math.PI / 2);
      // RingGeometry theta=0 starts on +X; rotating by -PI/2 around +Y maps +X -> +Z (outward)
      arcGeo.rotateY(-Math.PI / 2);
      const arcMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? '#54ddf0' : '#438cff',
        transparent: true,
        opacity: variant === 'hero' ? 0.13 : 0.07,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const arcMesh = new THREE.Mesh(arcGeo, arcMat);
      arcMesh.position.set(0, -yOffset, 0.05);
      podGroup.add(arcMesh);

      // Subtle wireframe edge rays along the outward FOV cone boundary
      const rayPoints = [
        new THREE.Vector3(
          Math.sin(-fovHalf) * fovInner,
          -yOffset,
          0.05 + Math.cos(-fovHalf) * fovInner
        ),
        new THREE.Vector3(
          Math.sin(-fovHalf) * fovOuter,
          -yOffset,
          0.05 + Math.cos(-fovHalf) * fovOuter
        ),
        new THREE.Vector3(
          Math.sin(fovHalf) * fovInner,
          -yOffset,
          0.05 + Math.cos(fovHalf) * fovInner
        ),
        new THREE.Vector3(
          Math.sin(fovHalf) * fovOuter,
          -yOffset,
          0.05 + Math.cos(fovHalf) * fovOuter
        ),
      ];
      const rayGeo = new THREE.BufferGeometry().setFromPoints(rayPoints);
      const rayMat = new THREE.LineBasicMaterial({
        color: idx === 0 ? '#54ddf0' : '#438cff',
        transparent: true,
        opacity: variant === 'hero' ? 0.42 : 0.24,
      });
      podGroup.add(new THREE.LineSegments(rayGeo, rayMat));

      beltRoot.add(podGroup);
      sensorGroups.push({ group: podGroup, basePos, normal, lensMat: podLensMat, arcMesh });

      // Inner coin vibration motor aligned to same sector
      const motorBase = beltPoint(angle, rx - 0.17, rz - 0.17, 0);
      const motorGroup = new THREE.Group();
      motorGroup.position.copy(motorBase);
      motorGroup.lookAt(motorBase.clone().sub(normal));

      const mMat = motorCopperMat.clone();
      const coinMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.045, 24),
        mMat
      );
      coinMesh.rotation.x = Math.PI / 2;
      coinMesh.userData.componentId = 'motors';
      motorGroup.add(coinMesh);

      beltRoot.add(motorGroup);
      motorGroups.push({ group: motorGroup, basePos: motorBase, normal, mat: mMat });
    });

    // Concentric floor radar grid & animated scanning rings
    const radarGroup = new THREE.Group();
    radarGroup.position.y = -0.58;
    scene.add(radarGroup);

    [1.6, 2.25, 2.95].forEach((radius, idx) => {
      const ringGeo = new THREE.RingGeometry(radius - 0.012, radius, 96);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 1 ? '#54ddf0' : '#438cff',
        transparent: true,
        opacity: idx === 1 ? 0.25 : 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      radarGroup.add(new THREE.Mesh(ringGeo, ringMat));
    });

    const pulseRingGeo = new THREE.RingGeometry(1.75, 1.81, 96);
    pulseRingGeo.rotateX(-Math.PI / 2);
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: '#54ddf0',
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const pulseRingMesh = new THREE.Mesh(pulseRingGeo, pulseRingMat);
    radarGroup.add(pulseRingMesh);

    // Interactive pointer drag & click selection
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointer = { x: 0, y: 0 };
    let currentYaw = targetStateRef.current.yaw;
    let currentPitch = targetStateRef.current.pitch;
    let currentDistance = targetStateRef.current.distance;
    let currentExplode = targetStateRef.current.explode;
    let userInteracting = false;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      userInteracting = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPointer = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      lastPointer = { x: e.clientX, y: e.clientY };
      targetStateRef.current.yaw -= dx * 0.008;
      targetStateRef.current.pitch = Math.max(
        0.1,
        Math.min(1.15, targetStateRef.current.pitch + dy * 0.006)
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
      const moved = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (moved < 6 && onSelectComponent) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(beltRoot.children, true);
        const match = hits.find((h) => typeof h.object.userData.componentId === 'string');
        if (match) {
          onSelectComponent(match.object.userData.componentId as string);
        }
      }
      setTimeout(() => {
        userInteracting = false;
      }, 2500);
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Resize observer wrapped in rAF to prevent ResizeObserver loop notifications
    let resizeRaf = 0;
    const handleResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (!container) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      });
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let labelFrameCounter = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (variant === 'hero' && !userInteracting && !isDragging) {
        targetStateRef.current.yaw += 0.0022;
      }

      // Smooth interpolation
      currentYaw += (targetStateRef.current.yaw - currentYaw) * 0.08;
      currentPitch += (targetStateRef.current.pitch - currentPitch) * 0.08;
      currentDistance += (targetStateRef.current.distance - currentDistance) * 0.08;
      currentExplode += (targetStateRef.current.explode - currentExplode) * 0.08;

      // Apply exploded offsets smoothly
      paddingGroup.position.y = -0.52 * currentExplode;
      cablingGroup.position.y = 0.48 * currentExplode;
      enclosureGroup.position
        .copy(encBasePos)
        .add(new THREE.Vector3(0, 0.14 * currentExplode, -0.78 * currentExplode));
      fasteningGroup.position.set(0, 0.1 * currentExplode, 0.65 * currentExplode);

      const sel = targetStateRef.current.selectedComponentId;

      sensorGroups.forEach((sg, idx) => {
        sg.group.position
          .copy(sg.basePos)
          .addScaledVector(sg.normal, 0.56 * currentExplode);
        const pulse = 0.32 + 0.25 * Math.sin(elapsed * 2.4 + idx * 1.05);
        sg.lensMat.emissiveIntensity = sel === 'sensors' ? 1.5 : pulse;
        const arcMat = sg.arcMesh.material as THREE.MeshBasicMaterial;
        arcMat.opacity =
          sel === 'sensors'
            ? 0.22
            : variant === 'hero'
              ? 0.08 + 0.05 * Math.sin(elapsed * 2 + idx)
              : 0.04;
      });

      motorGroups.forEach((mg, idx) => {
        mg.group.position
          .copy(mg.basePos)
          .addScaledVector(mg.normal, -0.34 * currentExplode)
          .add(new THREE.Vector3(0, -0.25 * currentExplode, 0));
        mg.mat.emissiveIntensity =
          sel === 'motors' ? 1.4 : 0.1 + 0.12 * Math.sin(elapsed * 3 + idx);
      });

      // Highlight selected materials gently
      cableMat.emissiveIntensity = sel === 'cabling' ? 1.5 : 0.45;
      paddingMat.emissive = new THREE.Color(sel === 'padding' ? '#1c3b66' : '#000000');
      paddingMat.emissiveIntensity = sel === 'padding' ? 0.6 : 0;

      // Subtle hover float on belt
      beltRoot.position.y = Math.sin(elapsed * 1.4) * 0.045;

      // Radar pulse ring expansion
      const wave = (elapsed * 0.45) % 1;
      const scale = 0.8 + wave * 0.95;
      pulseRingMesh.scale.set(scale, 1, scale);
      pulseRingMat.opacity = (1 - wave) * 0.42;

      // Orbit camera position
      camera.position.x =
        Math.sin(currentYaw) * Math.cos(currentPitch) * currentDistance;
      camera.position.y = Math.sin(currentPitch) * currentDistance + 0.2;
      camera.position.z =
        Math.cos(currentYaw) * Math.cos(currentPitch) * currentDistance;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      // Update projected labels at ~20Hz in hero mode to minimize React re-renders
      labelFrameCounter++;
      if (variant === 'hero' && labelFrameCounter % 3 === 0) {
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 460;
        setLabels((prev) =>
          prev.map((lbl) => {
            const worldPos = lbl.anchorLocal.clone().applyMatrix4(beltRoot.matrixWorld);
            const projected = worldPos.project(camera);
            const x = (projected.x * 0.5 + 0.5) * w;
            const y = (-projected.y * 0.5 + 0.5) * h;
            const inFront = projected.z < 1 && x > 40 && x < w - 40 && y > 30 && y < h - 30;
            return { ...lbl, screenX: x, screenY: y, visible: inFront };
          })
        );
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.dispose();
    };
  }, [variant, onSelectComponent, webglUnavailable]);

  if (webglUnavailable) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-2xl border border-[#438CFF]/25 bg-[#0D1118]/90 p-8 ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto mb-4 h-36 w-56 rounded-full border-4 border-[#2D3748] bg-[#121923] shadow-[0_0_50px_rgba(67,140,255,0.2)]" />
          <p className="font-mono text-xs uppercase tracking-widest text-[#54DDF0]">
            OCULUS Conceptual Belt CAD Preview
          </p>
          <p className="mt-1 text-xs text-[#929EAF]">
            WebGL hardware acceleration unavailable in this browser session.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-full overflow-hidden select-none ${className}`}>
      <div
        ref={containerRef}
        className="h-full w-full overflow-hidden"
        aria-label="Interactive 3D render of the OCULUS wearable belt"
      />

      {variant === 'hero' && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {labels.map((lbl) =>
            lbl.visible ? (
              <div
                key={lbl.id}
                style={{
                  transform: `translate3d(${Math.round(lbl.screenX)}px, ${Math.round(lbl.screenY)}px, 0)`,
                }}
                className="absolute top-0 left-0 -translate-x-1/2 -translate-y-full pb-3 transition-opacity duration-200"
              >
                <div className="rounded-lg border border-[#54DDF0]/30 bg-[#07090D]/80 px-2.5 py-1.5 backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#54DDF0]" />
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[#F5F7FA] uppercase">
                      {lbl.title}
                    </span>
                  </div>
                  <div className="font-mono text-[9px] tracking-widest text-[#54DDF0]">
                    {lbl.spec}
                  </div>
                </div>
                <div className="mx-auto h-3 w-px bg-gradient-to-b from-[#54DDF0]/70 to-transparent" />
              </div>
            ) : null
          )}
        </div>
      )}

      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-[#929EAF]/15 bg-[#07090D]/75 px-3 py-1 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#438CFF]" />
        <span className="font-mono text-[10px] tracking-wider text-[#929EAF] uppercase">
          Drag to orbit 3D concept
        </span>
      </div>
    </div>
  );
}
