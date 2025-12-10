const API='http://localhost:8000';

async function login(){
 const email=document.getElementById('email').value;
 const password=document.getElementById('password').value;
 const r=await fetch(API+'/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
 const data=await r.json();
 if(data.token){localStorage.setItem('token',data.token);location='tasks.html';}
}

async function register(){
 const name=document.getElementById('name').value;
 const email=document.getElementById('email').value;
 const password=document.getElementById('password').value;
 await fetch(API+'/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})});
 location='index.html';
}

async function loadTasks(){
 const token=localStorage.getItem('token');
 const r=await fetch(API+'/tasks',{headers:{Authorization:'Bearer '+token}});
 const tasks=await r.json();
 const list=document.getElementById('taskList');
 list.innerHTML='';
 tasks.forEach(t=>{
  const li=document.createElement('li');
  li.innerHTML=`${t.text} <button onclick="delTask(${t.id})">Excluir</button>`;
  list.appendChild(li);
 });
}

async function addTask(){
 const text=document.getElementById('taskText').value;
 const token=localStorage.getItem('token');
 await fetch(API+'/tasks',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({text})});
 loadTasks();
}

async function delTask(id){
 const token=localStorage.getItem('token');
 await fetch(API+'/tasks/'+id,{method:'DELETE',headers:{Authorization:'Bearer '+token}});
 loadTasks();
}

function logout(){localStorage.removeItem('token');location='index.html';}

if(location.pathname.includes('tasks')) loadTasks();
