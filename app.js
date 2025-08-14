// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// 1. Array para almacenar los nombres de los amigos
let amigos = [];

// 2. Función para agregar amigos
function agregarAmigo() {
    // Capturar el valor del campo de entrada
    let entrada = document.getElementById('amigo');
    let nombreAmigo = entrada.value.trim();
    
    // Validar la entrada
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    
    // Actualizar el array de amigos
    amigos.push(nombreAmigo);
    
    // Limpiar el campo de entrada
    entrada.value = '';
    
    // Actualizar la lista visual (opcional)
    actualizarListaAmigos();
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
    let listaElemento = document.getElementById('listaAmigos');
    if (listaElemento) {
        listaElemento.innerHTML = '';
        amigos.forEach(function(amigo, index) {
            listaElemento.innerHTML += `<li>${amigo}</li>`;
        });
    }
}

// 3. Función para sortear los amigos
function sortearAmigo() {
    // Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert('No hay amigos disponibles para sortear. Agrega algunos primero.');
        return;
    }
    
    // Generar un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtener el nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `El amigo sorteado es: <strong>${amigoSorteado}</strong>`;
}

// Función adicional para limpiar la lista
function limpiarLista() {
    amigos = [];
    actualizarListaAmigos();
    let resultado = document.getElementById('resultado');
    if (resultado) {
        resultado.innerHTML = '';
    }
}
