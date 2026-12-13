const $ = name => document.querySelector(`[data-value='${name}']`)

const gameboard = $("gameboard")
const char = $("char")
const obstacle = $("obstacle")
const hud = $("hud")
const scoreEl = $("score")
const bestEl = $("best")
const startScreen = $("start-screen")
const startButton = $("start-button")
const ranking = $("ranking")
const rankingEmpty = $("ranking-empty")
const gameoverScreen = $("gameover-screen")
const finalScoreEl = $("final-score")
const newRecordEl = $("new-record")

const CONFIG = {
  // Velocidade do cano em px/s: começa em `base`, soma `step` a cada ponto, até `max`
  speed: { base: 420, step: 22, max: 1100 },
  // Pulo: altura máxima (px) e tempo no ar (s). Sempre igual, mesmo com o jogo mais rápido.
  jump: { height: 200, airtime: 0.62 },
  // O cano alto aparece a partir desta pontuação, com esta chance
  highObstacle: { fromScore: 3, chance: 0.4 },
  // Distância extra aleatória (px) antes do próximo cano entrar na tela
  spawnGap: { min: 0, max: 320 },
  // Folga da colisão para o sprite (que tem bordas transparentes)
  hitbox: { charInsetX: 32, obstacleInsetX: 6, obstacleInsetTop: 4 },
  // Tempo (ms) antes de aceitar o clique que volta para a tela inicial
  gameoverDelay: 500,
  storageKey: "vanilla-js-game:scores",
  rankingSize: 5,
  charSprite: "./images/mario-gif.gif",
  charDeadSprite: "./images/game-over.webp",
}

const JUMP_KEYS = [" ", "Spacebar", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]

// Física do pulo derivada da altura e do tempo no ar
const GRAVITY = (8 * CONFIG.jump.height) / CONFIG.jump.airtime ** 2
const JUMP_VELOCITY = (4 * CONFIG.jump.height) / CONFIG.jump.airtime

const state = {
  screen: "start", // "start" | "playing" | "over"
  score: 0,
  charY: 0,
  charVY: 0,
  obstacleX: 0,
  lastFrame: 0,
  overAt: 0,
}

/* ---------- Recordes (localStorage) ---------- */

const loadScores = () => {
  try {
    const scores = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "[]")
    return Array.isArray(scores) ? scores.filter(s => Number.isFinite(s?.score)) : []
  } catch (e) {
    return []
  }
}

const saveScore = score => {
  const scores = loadScores()
  const best = scores[0]?.score ?? 0
  if (score > 0) {
    scores.push({ score, date: new Date().toISOString() })
    scores.sort((a, b) => b.score - a.score)
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(scores.slice(0, CONFIG.rankingSize)))
    } catch (e) {
      console.error("Não foi possível salvar o recorde: ", e)
    }
  }
  return score > best
}

const bestScore = () => loadScores()[0]?.score ?? 0

const formatDate = iso => {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("pt-BR")
}

const renderRanking = () => {
  const scores = loadScores()
  ranking.replaceChildren(...scores.map(({ score, date }) => {
    const li = document.createElement("li")
    const points = document.createElement("span")
    points.className = "points"
    points.textContent = `${score} ${score === 1 ? "ponto" : "pontos"}`
    const when = document.createElement("span")
    when.className = "date"
    when.textContent = formatDate(date)
    li.append(points, when)
    return li
  }))
  rankingEmpty.hidden = scores.length > 0
}

/* ---------- Jogo ---------- */

const currentSpeed = () => Math.min(CONFIG.speed.base + state.score * CONFIG.speed.step, CONFIG.speed.max)

const spawnObstacle = () => {
  const { fromScore, chance } = CONFIG.highObstacle
  const isHigh = state.score >= fromScore && Math.random() < chance
  obstacle.classList.toggle("obstacle-high", isHigh)
  const gap = CONFIG.spawnGap.min + Math.random() * (CONFIG.spawnGap.max - CONFIG.spawnGap.min)
  state.obstacleX = gameboard.clientWidth + gap
}

const render = () => {
  char.style.bottom = `${state.charY}px`
  obstacle.style.left = `${state.obstacleX}px`
}

const resetChar = () => {
  char.src = CONFIG.charSprite
  char.style.width = ""
  char.style.marginLeft = ""
  state.charY = 0
  state.charVY = 0
}

const showScreen = screen => {
  state.screen = screen
  startScreen.hidden = screen !== "start"
  gameoverScreen.hidden = screen !== "over"
  hud.hidden = screen !== "playing"
  gameboard.classList.toggle("is-stopped", screen === "over")
}

const goToStart = () => {
  resetChar()
  obstacle.classList.remove("obstacle-high")
  state.obstacleX = gameboard.clientWidth
  render()
  renderRanking()
  showScreen("start")
  startButton.focus()
}

const startGame = () => {
  resetChar()
  state.score = 0
  scoreEl.textContent = "0"
  bestEl.textContent = bestScore()
  spawnObstacle()
  render()
  showScreen("playing")
  state.lastFrame = performance.now()
  requestAnimationFrame(tick)
}

const gameOver = () => {
  char.src = CONFIG.charDeadSprite
  const rootStyle = getComputedStyle(document.documentElement)
  char.style.width = rootStyle.getPropertyValue("--char-dead-width").trim()
  char.style.marginLeft = rootStyle.getPropertyValue("--char-dead-margin-left").trim()

  const isRecord = saveScore(state.score)
  finalScoreEl.textContent = state.score
  newRecordEl.hidden = !isRecord
  state.overAt = performance.now()
  showScreen("over")
}

const jump = () => {
  if (state.screen !== "playing" || state.charY > 0 || state.charVY > 0) return
  state.charVY = JUMP_VELOCITY
}

const isColliding = () => {
  const { charInsetX, obstacleInsetX, obstacleInsetTop } = CONFIG.hitbox
  const charLeft = char.offsetLeft + charInsetX
  const charRight = char.offsetLeft + char.offsetWidth - charInsetX
  const obstacleLeft = state.obstacleX + obstacleInsetX
  const obstacleRight = state.obstacleX + obstacle.offsetWidth - obstacleInsetX
  const obstacleTop = obstacle.offsetHeight - obstacleInsetTop
  return charRight > obstacleLeft && charLeft < obstacleRight && state.charY < obstacleTop
}

const tick = now => {
  if (state.screen !== "playing") return
  // Limita o passo para a física não "pular" frames quando a aba volta do segundo plano
  const dt = Math.min((now - state.lastFrame) / 1000, 0.05)
  state.lastFrame = now

  // Pulo
  if (state.charY > 0 || state.charVY > 0) {
    state.charVY -= GRAVITY * dt
    state.charY = Math.max(0, state.charY + state.charVY * dt)
    if (state.charY === 0) state.charVY = 0
  }

  // Cano
  state.obstacleX -= currentSpeed() * dt
  if (state.obstacleX + obstacle.offsetWidth < 0) {
    state.score += 1
    scoreEl.textContent = state.score
    if (state.score > Number(bestEl.textContent)) bestEl.textContent = state.score
    spawnObstacle()
  }

  render()

  if (isColliding()) return gameOver()
  requestAnimationFrame(tick)
}

/* ---------- Controles ---------- */

const leaveGameover = () => {
  if (performance.now() - state.overAt < CONFIG.gameoverDelay) return
  goToStart()
}

window.addEventListener("keydown", event => {
  if (state.screen === "playing" && JUMP_KEYS.includes(event.key)) {
    event.preventDefault()
    jump()
  } else if (state.screen === "start" && event.key === "Enter" && event.target !== startButton) {
    event.preventDefault()
    startGame()
  } else if (state.screen === "over" && !event.repeat) {
    event.preventDefault()
    leaveGameover()
  }
})

gameboard.addEventListener("pointerdown", event => {
  if (state.screen === "playing") {
    event.preventDefault()
    jump()
  } else if (state.screen === "over") {
    leaveGameover()
  }
})

startButton.addEventListener("click", startGame)

goToStart()
