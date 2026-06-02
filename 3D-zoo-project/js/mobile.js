document.addEventListener('DOMContentLoaded', () => {
  const imageInput = document.getElementById('image-input');
  const dropZone = document.getElementById('drop-zone');
  const previewContainer = document.getElementById('preview-container');
  const imagePreview = document.getElementById('image-preview');
  const submitBtn = document.getElementById('submit-btn');
  const cancelBtn = document.getElementById('cancel-btn');
  const statusContainer = document.getElementById('status-container');
  const statusText = document.getElementById('status-text');

  let selectedFile = null;

  // --- 1. 写真が選択された時の処理 ---
  imageInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      selectedFile = file;

      // 画像のプレビュー表示用のURLを作成
      const reader = new FileReader();
      reader.onload = (event) => {
          imagePreview.src = event.target.result;
          
          // UIの切り替え（選択枠を隠し、プレビューを表示）
          dropZone.classList.add('hidden');
          previewContainer.classList.remove('hidden');
      };
      reader.readAsDataURL(file);
  });

  // --- 2. 選び直す（キャンセル）ボタン ---
  cancelBtn.addEventListener('click', () => {
      selectedFile = null;
      imageInput.value = ''; // inputのリセット
      
      // UIを元に戻す
      dropZone.classList.remove('hidden');
      previewContainer.classList.add('hidden');
  });

  // --- 3. 送信ボタン（本番ではここにバックエンドへのAPI通信を書きます） ---
  submitBtn.addEventListener('click', () => {
      if (!selectedFile) return;

      // プレビューを隠してローディングを表示
      previewContainer.classList.add('hidden');
      statusContainer.classList.remove('hidden');

      console.log("画像をサーバーへ送信中...", selectedFile.name);

      // --- 擬似的な通信待ち（APIを叩いているテイの演出） ---
      setTimeout(() => {
          statusText.innerText = "3Dモデルを読み込み中...";
          
          setTimeout(() => {
              // 送信完了の演出
              const spinner = document.querySelector('.spinner');
              if(spinner) spinner.classList.add('hidden');
              
              statusText.innerHTML = "✨ 完了しました！ ✨<br><br>MacBookの画面を見てね！";
          }, 2000); // 3Dモデル生成にかかる時間（仮）

      }, 2000); // 画像アップロードにかかる時間（仮）
  });
});

// --- 7. 🌟追加：スマホ接続用のQRコード自動生成 ---
function generateQRCode() {
  // 現在のMacBookのURLをベースに、スマホ用ページ（mobile.html）へのパスを作る
  // 例: http://localhost:8000/index.html -> http://localhost:8000/mobile.html
  const currentUrl = window.location.href;
  const mobileUrl = currentUrl.replace('index.html', 'mobile.html').split('?')[0];

  // QRコードを表示する要素を取得
  const qrContainer = document.getElementById('qrcode-container');
  
  // QRコードの生成
  new QRCode(qrContainer, {
      text: mobileUrl,
      width: 128,
      height: 128,
      colorDark : "#000000",
      colorLight : "#ffffff",
      correctLevel : QRCode.CorrectLevel.H
  });

  console.log("スマホ用アップロードURL:", mobileUrl);
}

// 起動時にQRコードを生成
generateQRCode();