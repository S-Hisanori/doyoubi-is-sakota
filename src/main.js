import './style.css'

// おみくじの結果データ
const fortunes = [
  { title: '大吉', color: '#d4af37', message: '大吉!!　いい行動をすればいいことがあるかも', caution: '勢いに任せず、周りへの感謝を忘れずに。', money: '思わぬ臨時収入の予感。貯蓄を始めると吉。' },
  { title: '中吉', color: '#ff6b35', message: '良い運勢です。前向きに進みましょう！', caution: '無理を重ねず、計画的に行動しましょう。', money: '安定した金運。必要なものへの出費は吉。' },
  { title: '小吉', color: '#ff8c42', message: 'まずまずの運勢。小さな幸せを大切に！', caution: '小さな変化を見逃さず、焦らず進みましょう。', money: '節約が実を結ぶ日。衝動買いは控えて。' },
  { title: '吉', color: '#ff3c38', message: '運が味方しています！', caution: '慣れたことでも、最後まで丁寧に確認を。', money: '人とのつながりが金運を呼びます。お礼を大切に。' },
  { title: '凶', color: '#2b2d42', message: '困難もありますが、乗り越えられます！', caution: '大きな決断は急がず、慎重に考えましょう。', money: '大きな買い物は延期して、財布の紐を締めて。' }
]

document.querySelector('#app').innerHTML = `
<div class="omikuji-container">
  <h1 class="title">おみくじ</h1>
  <p class="subtitle">今日の運勢を占いましょう</p>
  
  <div class="animation-section">
    <!-- おみくじ箱 -->
    <div id="omikuji-box" class="omikuji-box">
      <div class="box-top"></div>
      <div class="box-body">
        <div class="box-front"></div>
        <div class="box-side"></div>
      </div>
      <div class="box-bottom"></div>
    </div>
    
    <!-- おみくじの棒 -->
    <div id="stick" class="stick hidden">
      <div class="stick-body"></div>
    </div>
    
    <!-- 結果表示エリア -->
    <div id="result" class="result hidden">
      <div class="result-paper">
        <div class="paper-header">運勢</div>
        <div class="result-title" id="result-title"></div>
        <div class="result-message" id="result-message"></div>
        <div class="fortune-detail">
          <p><strong>気を付けること</strong><span id="result-caution"></span></p>
          <p><strong>金回り</strong><span id="result-money"></span></p>
        </div>
        <div class="paper-footer"></div>
      </div>
    </div>
  </div>
  
  <div class="button-wrapper">
    <button id="fortune-btn" class="fortune-btn">おみくじを引く</button>
  </div>
</div>
`

// ボタンのクリック処理
const fortuneBtn = document.querySelector('#fortune-btn')
const omikujiBox = document.querySelector('#omikuji-box')
const stickDiv = document.querySelector('#stick')
const resultDiv = document.querySelector('#result')
const resultTitle = document.querySelector('#result-title')
const resultMessage = document.querySelector('#result-message')
const resultCaution = document.querySelector('#result-caution')
const resultMoney = document.querySelector('#result-money')

fortuneBtn.addEventListener('click', () => {
  fortuneBtn.disabled = true
  resultDiv.classList.add('hidden')
  stickDiv.classList.remove('hidden')
  
  // ステップ1：おみくじ箱が揺れる（1秒）
  omikujiBox.classList.add('shake')
  
  // ステップ2：0.5秒後に棒が出てくる（出現アニメーション0.8秒）
  setTimeout(() => {
    omikujiBox.classList.remove('shake')
    stickDiv.classList.add('appear')
  }, 500)
  
  // ステップ3：1.5秒後に結果を表示
  setTimeout(() => {
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)]
    
    stickDiv.classList.add('hidden')
    resultDiv.classList.remove('hidden')
    resultTitle.textContent = randomFortune.title
    resultTitle.style.color = randomFortune.color
    resultMessage.textContent = randomFortune.message
    resultCaution.textContent = randomFortune.caution
    resultMoney.textContent = randomFortune.money
    
    fortuneBtn.disabled = false
  }, 1500)
})
