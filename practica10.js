class Persona {
    constructor(nombre, apellidos, edad) {
    this.nombre = nombre;
    this.apellidos = apellidos;
    this.edad = edad;
}
}

let personas = [];

function persona() {
    if (personas.length >= 5) {
    alert("Ya se ingresaron 5 personas. No se pueden añadir más.");
    return;
    }

    const nombre = prompt("Ingrese su nombre:");
    const apellidos = prompt("Ingrese sus apellidos:");
    const edad = prompt("Ingrese su edad:");

    const nuevaPersona = new Persona(nombre, apellidos, edad);
    personas.push(nuevaPersona);
}

function mostrarPersonas() {
    let resultadoDiv = document.getElementById("resultado");
    
    if (personas.length === 0) {
        resultadoDiv.textContent = "No hay personas registradas.";
        return;
    }

    resultadoDiv.innerHTML = "<h1>Lista de personas:</h1>";
    personas.forEach((p, i) => {
        resultadoDiv.innerHTML += `<p>${i + 1}. ${p.nombre} ${p.apellidos}, ${p.edad} años</p>`;
    });
}