// 1️⃣ Mostrar instrucciones
alert("Calcular promedio del curso.\nPonderaciones:\nNota 1: 25%\nNota 2: 35%\nNota 3: 40%");

// 2️⃣ Pedir cantidad de alumnos
let cantidadAlumnos = parseFloat(prompt("Ingrese la cantidad de alumnos:"));

// 3️⃣ Variable acumuladora
let notasCurso = 0;

// 4️⃣ Iteración según cantidad de alumnos
for (let i = 1; i <= cantidadAlumnos; i++) {

    // Pedir notas
    let nota1 = parseFloat(prompt("Alumno " + i + " - Ingrese Nota 1:"));
    let nota2 = parseFloat(prompt("Alumno " + i + " - Ingrese Nota 2:"));
    let nota3 = parseFloat(prompt("Alumno " + i + " - Ingrese Nota 3:"));

    // Aplicar ponderaciones
    let promedioAlumno = 
        (nota1 * 0.25) + 
        (nota2 * 0.35) + 
        (nota3 * 0.40);

    // Sumar promedio al acumulador
    notasCurso += promedioAlumno;
}

// 5️⃣ Calcular promedio final del curso
let promedioCurso = notasCurso / cantidadAlumnos;

// 6️⃣ Mostrar resultado
document.write("<h2>El promedio general del curso es: " 
               + promedioCurso.toFixed(2) + "</h2>");

console.log("Promedio del curso:", promedioCurso.toFixed(2));