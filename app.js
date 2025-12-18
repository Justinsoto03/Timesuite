function go(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* LOGIN */
function login(){
  const user=usernameInput.value.trim();
  if(user==="Papaconpollo"){
    loginError.style.display="none";
    go("home");
  }else{
    loginError.style.display="block";
  }
}

/* TASKS */
let tasks=[];
function addTask(){
  if(!taskInput.value)return;
  tasks.push(taskInput.value);
  taskInput.value="";
  renderTasks();
}
function renderTasks(){
  taskList.innerHTML="";
  tasks.forEach(t=>{
    const li=document.createElement("li");
    li.textContent=t;
    taskList.appendChild(li);
  });
}

/* INVENTORY */
const inventory={embutidos:[],lacteos:[],carnes:[],verduras:[]};
function addItem(){
  if(!itemInput.value)return;
  inventory[categoryInput.value].push(itemInput.value);
  itemInput.value="";
  renderInventory();
}
function renderInventory(){
  Object.keys(inventory).forEach(c=>{
    const ul=document.getElementById(c);
    ul.innerHTML="";
    inventory[c].forEach(i=>{
      const li=document.createElement("li");
      li.textContent=i;
      ul.appendChild(li);
    });
  });
}

/* CALENDAR */
let currentDate=new Date(),selectedDate=null,events={};

function renderCalendar(){
  calendarGrid.innerHTML="";
  monthYear.textContent=currentDate.toLocaleDateString("es",{month:"long",year:"numeric"});
  const y=currentDate.getFullYear(),m=currentDate.getMonth();
  const first=new Date(y,m,1).getDay();
  const days=new Date(y,m+1,0).getDate();

  for(let i=0;i<first;i++)calendarGrid.appendChild(document.createElement("div"));

  for(let d=1;d<=days;d++){
    const div=document.createElement("div");
    div.className="calendar-day";
    div.textContent=d;
    const k=`${y}-${m}-${d}`;
    if(events[k])div.classList.add("has-event");
    div.onclick=()=>selectDate(d,div);
    calendarGrid.appendChild(div);
  }
}

function selectDate(d,el){
  selectedDate=new Date(currentDate.getFullYear(),currentDate.getMonth(),d);
  document.querySelectorAll(".calendar-day").forEach(x=>x.classList.remove("active"));
  el.classList.add("active");
  selectedDateTitle.textContent="Eventos - "+selectedDate.toLocaleDateString();
  renderEvents();
}

function addCalendarEvent(){
  if(!selectedDate||!eventInput.value)return;
  const k=`${selectedDate.getFullYear()}-${selectedDate.getMonth()}-${selectedDate.getDate()}`;
  events[k]=events[k]||[];
  events[k].push(eventInput.value);
  eventInput.value="";
  renderCalendar();
  renderEvents();
}

function renderEvents(){
  eventList.innerHTML="";
  if(!selectedDate)return;
  const k=`${selectedDate.getFullYear()}-${selectedDate.getMonth()}-${selectedDate.getDate()}`;
  (events[k]||[]).forEach(e=>{
    const li=document.createElement("li");
    li.textContent=e;
    eventList.appendChild(li);
  });
}

function prevMonth(){currentDate.setMonth(currentDate.getMonth()-1);renderCalendar()}
function nextMonth(){currentDate.setMonth(currentDate.getMonth()+1);renderCalendar()}

/* GAME */
/* GAME: ATRAPA EL TIEMPO */
let gameScore = 0;
let timeLeft = 30;
let gameInterval = null;
let spawnInterval = null;

function startGame() {
  gameScore = 0;
  timeLeft = 30;
  score.textContent = "Puntaje: 0";
  timer.textContent = "⏱️ 30s";
  gameStatus.textContent = "¡Vamos!";
  gameArea.innerHTML = "";

  clearInterval(gameInterval);
  clearInterval(spawnInterval);

  gameInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = `⏱️ ${timeLeft}s`;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  spawnInterval = setInterval(spawnCircle, 800);
}

function spawnCircle() {
  const circle = document.createElement("div");
  circle.className = "time-circle";
  circle.textContent = "⏰";

  const size = 48;
  const x = Math.random() * (gameArea.clientWidth - size);
  const y = Math.random() * (gameArea.clientHeight - size);

  circle.style.left = x + "px";
  circle.style.top = y + "px";

  circle.onclick = () => {
    gameScore++;
    score.textContent = "Puntaje: " + gameScore;
    circle.remove();
  };

  gameArea.appendChild(circle);

  setTimeout(() => {
    if (circle.parentNode) circle.remove();
  }, 1200);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(spawnInterval);
  gameArea.innerHTML = "";
  gameStatus.textContent = `🎉 Juego terminado — Puntaje final: ${gameScore}`;
}


renderCalendar();
