import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export class ZooManager {
    constructor(scene) {
        this.scene = scene;
        this.gltfLoader = new GLTFLoader();
        this.activeModels = []; // 追加されたモデルを管理する配列

        // サンプルGLB（パーロット）のURL
        this.sampleUrl = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/Parrot.glb';
    }

    /**
     * モデルを動的にロードしてシーンに配置する
     */
    spawnModel() {
        console.log("モデルを読み込み中...");

        this.gltfLoader.load(
            this.sampleUrl,
            (gltf) => {
                const model = gltf.scene;

                // サイズ調整（サンプルのオウムは大きいため0.05倍に）
                model.scale.set(0.05, 0.05, 0.05);

                // 配置座標をランダムに決定
                const randomX = (Math.random() - 0.5) * 20;
                const randomZ = (Math.random() - 0.5) * 20;
                model.position.set(randomX, 0, randomZ);

                // 向きをランダムに決定
                model.rotation.y = Math.random() * Math.PI * 2;

                // 影の設定を適用
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });

                // シーンへ追加
                this.scene.add(model);

                // 管理用配列に登録
                this.activeModels.push({
                    mesh: model,
                    seed: Math.random() * 100,
                    baseY: 0
                });

                console.log(`モデルを配置しました: X:${randomX.toFixed(2)}, Z:${randomZ.toFixed(2)}`);
            },
            (xhr) => {
                const percent = (xhr.loaded / xhr.total) * 100;
                if (percent < 100) console.log(`読み込み中... ${Math.round(percent)}%`);
            },
            (error) => {
                console.error('モデルの読み込みに失敗しました:', error);
            }
        );
    }

    /**
     * 登録されているすべてのモデルのアニメーションを更新する
     * @param {number} elapsedTime - 経過時間（秒）
     */
    updateAnimations(elapsedTime) {
        const speed = 4;
        const jumpHeight = 1.5;

        this.activeModels.forEach((item) => {
            // ピョンピョン跳ねる動き（サイン波の絶対値）
            item.mesh.position.y = item.baseY + Math.abs(Math.sin(elapsedTime * speed + item.seed)) * jumpHeight;
            // ジャンプに合わせた前後の傾き
            item.mesh.rotation.z = Math.sin(elapsedTime * speed + item.seed) * 0.1;
        });
    }
}