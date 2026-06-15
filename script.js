// Buscar botón
const boton = document.getElementById("analizar"); //buscar el elemento con id "analizar" y asignarlo a la variable "boton"

// Escuchar click
//escucha cuando ocurre algo en el botón y ejecuta la función que se le pasa como segundo argumento, en este caso una función anónima que obtiene el valor del input y lo muestra en la consola
boton.addEventListener("click", function () {

    // Obtener input
    const input = document.getElementById("valor");

    // Obtener valor escrito
    const valor = input.value;

    // Buscar div resultado
    const resultado = document.getElementById("resultado");

    // Mostrar información
    //"Escribe contenido HTML dentro del div"
    resultado.innerHTML = `
    <p><strong>Valor original:</strong> ${valor}</p>

    <p><strong>Tipo:</strong> ${typeof valor}</p>

    <p><strong>Number:</strong> ${Number(valor)}</p>

    <p><strong>String:</strong> ${String(valor)}</p>

    <p><strong>Boolean:</strong> ${Boolean(valor)}</p>

    <p><strong>Es un numero valido?:</strong> ${!isNaN(Number(valor)) ? "Sí" : "No "}</p>
    
    `;

});