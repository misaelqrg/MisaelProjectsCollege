const mensajes = document.getElementById('mensajes');
const msgForm = document.getElementById('msgform');

const socket = io ('http://localhost:3000');

socket.on('message', data => {
    console.log(data);
    agregarMensaje(data);
})

msgForm.addEventListener('submit', e => {
    e.preventDefault();
  const msg = msgForm.msg.value; 
    socket.emit('chatmsg', msg);  
    msgForm.msg.value = '';        
});

function agregarMensaje(mensaje) {
    const html = `<div>${mensaje}</div>`;
    mensajes.innerHTML += html;
}