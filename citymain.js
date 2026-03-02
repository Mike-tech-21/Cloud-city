const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 光源
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(10, 10, 10);
scene.add(light);

// 城市分区数据（模拟从Java后端获取）
const cityData = { tech: 2, finance: 1, edu: 3 };

// 每个区生成3D方块
function createDistrict(xPos, yPos, color, floors) {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({color});
    for(let i=0; i<floors; i++){
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(xPos, 0.5 + i, yPos); // y方向堆叠
        scene.add(cube);
    }
}

// 创建三个区域
createDistrict(-2, 0, 0x4CAF50, cityData.tech);    // 科技区
createDistrict(0, 0, 0x2196F3, cityData.finance); // 金融区
createDistrict(2, 0, 0xFFC107, cityData.edu);     // 教育区

camera.position.z = 10;
camera.position.y = 5;
camera.lookAt(0,0,0);

// 渲染
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();