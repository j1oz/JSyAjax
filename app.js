window.onload = function() {
    document.getElementById('urlInput').value = document.URL;
};

/* ==================== JAVASCRIPT ==================== */

function comprobarPalindromo() {
    const input = document.getElementById('inputPalindromo').value;
    const resultado = document.getElementById('resultadoPalindromo');

    if (!input.trim()) {
        resultado.textContent = '⚠️ Por favor, introduce una cadena de texto.';
        return;
    }

    const cadenaLimpia = input
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, '');

    const cadenaInvertida = cadenaLimpia.split('').reverse().join('');

    if (cadenaLimpia === cadenaInvertida) {
        resultado.textContent = `✅ "${input}" SÍ es un palíndromo.`;
        resultado.style.color = '#28a745';
    } else {
        resultado.textContent = `❌ "${input}" NO es un palíndromo.`;
        resultado.style.color = '#dc3545';
    }
}

function encontrarMayor() {
    const num1 = parseFloat(document.getElementById('numero1').value);
    const num2 = parseFloat(document.getElementById('numero2').value);
    const resultado = document.getElementById('resultadoMayor');

    if (isNaN(num1) || isNaN(num2)) {
        resultado.textContent = '⚠️ Por favor, introduce dos números válidos.';
        resultado.style.color = '#dc3545';
        return;
    }

    if (num1 > num2) {
        resultado.textContent = `🏆 El número mayor es: ${num1}`;
        resultado.style.color = '#28a745';
    } else if (num2 > num1) {
        resultado.textContent = `🏆 El número mayor es: ${num2}`;
        resultado.style.color = '#28a745';
    } else {
        resultado.textContent = `🤝 Ambos números son iguales: ${num1}`;
        resultado.style.color = '#007bff';
    }
}

function extraerVocales() {
    const input = document.getElementById('inputVocales').value;
    const resultado = document.getElementById('resultadoVocales');

    if (!input.trim()) {
        resultado.textContent = '⚠️ Por favor, introduce una frase.';
        return;
    }

    const textoNormalizado = input
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const vocales = ['a', 'e', 'i', 'o', 'u'];
    const vocalesEncontradas = new Set();

    for (let char of textoNormalizado) {
        if (vocales.includes(char)) {
            vocalesEncontradas.add(char.toUpperCase());
        }
    }

    if (vocalesEncontradas.size > 0) {
        resultado.textContent = `🎤 Vocales encontradas: ${Array.from(vocalesEncontradas).join(', ')}`;
        resultado.style.color = '#28a745';
    } else {
        resultado.textContent = '❌ No se encontraron vocales en el texto.';
        resultado.style.color = '#dc3545';
    }
}

function contarVocales() {
    const input = document.getElementById('inputContarVocales').value;
    const resultado = document.getElementById('resultadoContarVocales');

    if (!input.trim()) {
        resultado.textContent = '⚠️ Por favor, introduce una frase.';
        return;
    }

    const textoNormalizado = input
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const contadores = { a: 0, e: 0, i: 0, o: 0, u: 0 };

    for (let char of textoNormalizado) {
        if (contadores.hasOwnProperty(char)) {
            contadores[char]++;
        }
    }

    const total = Object.values(contadores).reduce((sum, val) => sum + val, 0);

    if (total > 0) {
        resultado.innerHTML = `📊 Conteo de vocales:<br>
            A: ${contadores.a}, E: ${contadores.e}, I: ${contadores.i}, O: ${contadores.o}, U: ${contadores.u}<br>
            <strong>Total: ${total} vocales</strong>`;
        resultado.style.color = '#28a745';
    } else {
        resultado.textContent = '❌ No se encontraron vocales en el texto.';
        resultado.style.color = '#dc3545';
    }
}

/* ==================== AJAX ==================== */

function cargarContenido() {
    const url = document.getElementById('urlInput').value.trim();

    if (!url) {
        alert('⚠️ Por favor, introduce una URL válida.');
        return;
    }

    document.getElementById('estadoPeticion').textContent = 'Iniciando petición...';
    document.getElementById('codigoEstado').textContent = 'Esperando respuesta...';
    document.getElementById('cabecerasRespuesta').textContent = 'Esperando respuesta...';
    document.getElementById('contenidoRespuesta').textContent = 'Cargando contenido...';

    const xhr = new XMLHttpRequest();

    xhr.onreadystatechange = function() {
        const estadoDiv = document.getElementById('estadoPeticion');
        const estados = {
            0: '0 - UNSENT: Cliente creado, open() aún no llamado',
            1: '1 - OPENED: open() ha sido llamado',
            2: '2 - HEADERS_RECEIVED: send() llamado, cabeceras recibidas',
            3: '3 - LOADING: Descargando datos',
            4: '4 - DONE: Operación completada'
        };

        estadoDiv.textContent = estados[xhr.readyState];

        if (xhr.readyState === 4) {
            document.getElementById('codigoEstado').textContent = `Estado: ${xhr.status} - ${xhr.statusText}`;

            if (xhr.status === 200) {
                document.getElementById('contenidoRespuesta').textContent = xhr.responseText;
                document.getElementById('cabecerasRespuesta').textContent = xhr.getAllResponseHeaders();
            } else {
                document.getElementById('contenidoRespuesta').textContent = `❌ Error: ${xhr.status}`;
                document.getElementById('cabecerasRespuesta').textContent = 'Error en la petición.';
            }
        }
    };

    try {
        xhr.open('GET', url, true);
        xhr.send();
    } catch (error) {
        document.getElementById('contenidoRespuesta').textContent = `❌ Error: ${error.message}`;
        document.getElementById('estadoPeticion').textContent = 'Error en la petición';
    }
}
