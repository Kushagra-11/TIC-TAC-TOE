// script.js - Tic Tac Toe

const boardEl = document.getElementById('board');
const restartBtn = document.getElementById('restartBtn');
const newGameBtn = document.getElementById('newGameBtn');
const currentPlayerEl = document.getElementById('currentPlayer');
const messageEl = document.getElementById('message');

let board; // array of 9: 'X' | 'O' | null
let currentPlayer; // 'X' or 'O'
let running = true;

const winningLines = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function init(){
  board = Array(9).fill(null);
  currentPlayer = 'X';
  running = true;
  currentPlayerEl.textContent = currentPlayer;
  messageEl.textContent = 'Tap any square to start';
  newGameBtn.classList.add('hidden');
  renderBoard();
}

function renderBoard(){
  boardEl.innerHTML = '';
  for(let i=0;i<9;i++){
    const btn = document.createElement('button');
    btn.className = 'cell';
    btn.setAttribute('data-index', i);
    btn.setAttribute('aria-label', `Cell ${i+1}`);
    btn.setAttribute('role', 'gridcell');
    btn.addEventListener('click', onCellClick);

    const value = board[i];
    if(value){
      btn.textContent = value;
      btn.classList.add(value.toLowerCase());
    }

    boardEl.appendChild(btn);
  }
}

function onCellClick(e){
  if(!running) return;
  const idx = Number(e.currentTarget.dataset.index);
  if(board[idx]) return;

  board[idx] = currentPlayer;
  updateCell(idx);

  const result = checkGameStatus();
  if(result === 'win'){
    running = false;
    messageEl.textContent = `${currentPlayer} wins!`;
    highlightWinningCells();
    newGameBtn.classList.remove('hidden');
    return;
  }
  if(result === 'draw'){
    running = false;
    messageEl.textContent = `It's a draw!`;
    newGameBtn.classList.remove('hidden');
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  currentPlayerEl.textContent = currentPlayer;
  messageEl.textContent = `Player ${currentPlayer}'s turn`;
}

function updateCell(idx){
  const btn = boardEl.querySelector(`[data-index='${idx}']`);
  btn.textContent = board[idx];
  btn.classList.add(board[idx].toLowerCase());
}

function checkGameStatus(){
  for(const line of winningLines){
    const [a,b,c] = line;
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      board.winLine = line;
      return 'win';
    }
  }
  if(board.every(cell => cell)) return 'draw';
  return null;
}

function highlightWinningCells(){
  if(!board.winLine) return;
  for(const idx of board.winLine){
    const btn = boardEl.querySelector(`[data-index='${idx}']`);
    if(btn) btn.classList.add('win');
  }
}

restartBtn.addEventListener('click', ()=>{
  init();
});

newGameBtn.addEventListener('click', ()=>{
  init();
});

window.addEventListener('keydown', (e)=>{
  if(!running) return;
  const key = e.key;
  if(/^[1-9]$/.test(key)){
    const idx = Number(key)-1;
    if(!board[idx]){
      board[idx] = currentPlayer;
      updateCell(idx);
      const result = checkGameStatus();
      if(result === 'win'){
        running = false;
        messageEl.textContent = `${currentPlayer} wins!`;
        highlightWinningCells();
        newGameBtn.classList.remove('hidden');
        return;
      }
      if(result === 'draw'){
        running = false;
        messageEl.textContent = `It's a draw!`;
        newGameBtn.classList.remove('hidden');
        return;
      }
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      currentPlayerEl.textContent = currentPlayer;
      messageEl.textContent = `Player ${currentPlayer}'s turn`;
    }
  }
});

init();