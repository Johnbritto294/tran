// Global Navigation & Visuals Controller

// Page Loader Progress
function initLoader(onComplete) {
    const loader = document.getElementById('loadingScreen');
    const progress = document.getElementById('loadingProgress');
    if (!loader || !progress) return;
    
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                if (typeof onComplete === 'function') onComplete();
            }, 800);
        } else {
            width += Math.floor(Math.random() * 15) + 5;
            if (width > 100) width = 100;
            progress.style.width = width + '%';
        }
    }, 60);
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    if (menu) {
        menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
    }
}

// Nav Header Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});

// Setup Background Three.js Globe & Particle Starfield
function initThreeJS() {
    try {
        const container = document.getElementById('canvas-container');
        if (!container) return;

        const isMobile = window.innerWidth < 768;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);

        // WebGL Renderer with performance configurations
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: !isMobile,
            powerPreference: "high-performance"
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Globe Group
        const globeGroup = new THREE.Group();
        scene.add(globeGroup);

        // Central Wireframe Sphere
        const sphereGeom = new THREE.SphereGeometry(14, isMobile ? 16 : 24, isMobile ? 16 : 24);
        const sphereMat = new THREE.MeshBasicMaterial({
            color: 0x970747,
            wireframe: true,
            transparent: true,
            opacity: 0.1
        });
        const centralSphere = new THREE.Mesh(sphereGeom, sphereMat);
        globeGroup.add(centralSphere);

        // Glowing Nodes
        const nodesCount = isMobile ? 30 : 60;
        const nodesGeom = new THREE.BufferGeometry();
        const positions = new Float32Array(nodesCount * 3);
        const nodePositionsVec = [];

        for (let i = 0; i < nodesCount; i++) {
            const u = Math.random();
            const v = Math.random();
            const theta = u * 2.0 * Math.PI;
            const phi = Math.acos(2.0 * v - 1.0);
            const r = 14;

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            nodePositionsVec.push(new THREE.Vector3(x, y, z));
        }

        nodesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const nodesMat = new THREE.PointsMaterial({
            color: 0xFFFFFF,
            size: isMobile ? 0.6 : 0.45,
            transparent: true,
            opacity: 0.75
        });
        const glowingNodes = new THREE.Points(nodesGeom, nodesMat);
        globeGroup.add(glowingNodes);

        // Shipping Routes
        const routeLinesCount = isMobile ? 8 : 20;
        const routesMaterial = new THREE.LineBasicMaterial({
            color: 0x970747,
            transparent: true,
            opacity: 0.25
        });

        for (let i = 0; i < routeLinesCount; i++) {
            const n1 = nodePositionsVec[Math.floor(Math.random() * nodesCount)];
            const n2 = nodePositionsVec[Math.floor(Math.random() * nodesCount)];

            const points = [];
            const steps = isMobile ? 12 : 20;
            for (let j = 0; j <= steps; j++) {
                const t = j / steps;
                const p = new THREE.Vector3().lerpVectors(n1, n2, t);
                p.normalize().multiplyScalar(14 + Math.sin(t * Math.PI) * 1.5);
                points.push(p);
            }

            const routeGeom = new THREE.BufferGeometry().setFromPoints(points);
            const line = new THREE.Line(routeGeom, routesMaterial);
            globeGroup.add(line);
        }

        // Ambient Starfield
        const starsCount = isMobile ? 150 : 400;
        const starsGeom = new THREE.BufferGeometry();
        const starPositions = new Float32Array(starsCount * 3);

        for (let i = 0; i < starsCount; i++) {
            starPositions[i * 3] = (Math.random() - 0.5) * 180;
            starPositions[i * 3 + 1] = (Math.random() - 0.5) * 180;
            starPositions[i * 3 + 2] = (Math.random() - 0.5) * 180;
        }

        starsGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        const starsMat = new THREE.PointsMaterial({
            color: 0xFFFFFF,
            size: 0.12,
            transparent: true,
            opacity: 0.4
        });
        const stars = new THREE.Points(starsGeom, starsMat);
        scene.add(stars);

        camera.position.z = 32;

        // Parallax Mouse Interaction
        let mouseX = 0, mouseY = 0;
        if (!isMobile) {
            window.addEventListener('mousemove', (e) => {
                mouseX = (e.clientX - window.innerWidth / 2) * 0.003;
                mouseY = (e.clientY - window.innerHeight / 2) * 0.003;
            });
        }

        // Render Loop
        function tick() {
            requestAnimationFrame(tick);
            if (document.hidden) return;

            globeGroup.rotation.y += 0.0012;
            globeGroup.rotation.x += 0.0004;

            if (!isMobile) {
                globeGroup.position.x += (mouseX - globeGroup.position.x) * 0.05;
                globeGroup.position.y += (-mouseY - globeGroup.position.y) * 0.05;
            }

            renderer.render(scene, camera);
        }
        tick();

        // Handle Resizing
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

    } catch (e) {
        console.warn("Background Three.js animation canvas could not render.", e);
    }
}
