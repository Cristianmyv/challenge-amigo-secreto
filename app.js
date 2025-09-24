// Lista para almacenar nombres
const listaAmigos = [];

// Función añadir un amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre && !listaAmigos.includes(nombre)) {
        listaAmigos.push(nombre);
        mostrarLista();
        input.value = "";
    } else {
        alert("Por favor ingresa un nombre válido y que no esté repetido.");
    }
}

// Función lista en pantalla
function mostrarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";

    listaAmigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        ul.appendChild(li);
    });
}

// Función sorteo amigo secreto
function sortearAmigo() {
    if (listaAmigos.length < 1) {
        alert("Agrega al menos un nombre para hacer el sorteo.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const amigoSecreto = listaAmigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎁 El amigo secreto es: <strong>${amigoSecreto}</strong></li>`;
}