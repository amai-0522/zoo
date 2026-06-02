import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ZooManager } from './zooManager.js';

// --- 1. シーン・カメラ・レンダラーの初期化 ---
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB); // スカイブルー

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 10, 20);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI / 2 - 0.05;

// --- 2. ライティングの設定 ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(10, 20, 10);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
const d = 20;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

// --- 3. 簡易的な地面の作成 ---
const floorGeo = new THREE.PlaneGeometry(40, 40);
const floorMat = new THREE.MeshStandardMaterial({ color: 0x7CFC00, roughness: 0.8 });
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const gridHelper = new THREE.GridHelper(40, 20, 0x555555, 0x888888);
gridHelper.position.y = 0.01;
scene.add(gridHelper);

// --- 4. 動物園管理マネージャーの生成とイベント登録 ---
const zooManager = new ZooManager(scene);

// ボタンを押した時にマネージャー経由でモデルをスポーンさせる
document.getElementById('add-model-btn').addEventListener('click', () => {
    zooManager.spawnModel();
});

// --- 5. アニメーション（描画）ループ ---
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();
    controls.update();

    // マネージャーに管理しているキャラのアニメーションを更新させる
    zooManager.updateAnimations(elapsedTime);

    renderer.render(scene, camera);
}

animate();

// --- 6. ウィンドウリサイズ対応 ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// js/main.js の一番最後にあることを確認
function generateQRCode() {
  const macbookIP = "172.16.4.10";
  const mobileUrl = window.location.origin + '/mobile.html';
  const qrContainer = document.getElementById('qrcode-container');
  
  if (qrContainer) {
      qrContainer.innerHTML = '';
      new QRCode(qrContainer, {
          text: mobileUrl,
          width: 128,
          height: 128,
          colorDark : "#000000",
          colorLight : "#ffffff",
          correctLevel : QRCode.CorrectLevel.H
      });
      console.log("QRコードを生成しました:", mobileUrl);
  }
}

generateQRCode();