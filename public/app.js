const API_URL = "http://localhost:3000/telas";

let ultimaTelaBuscada = null;


// ======================================
// CARGAR TABLA DE TELAS
// ======================================

async function cargarTelas() {

    try {

        const respuesta = await fetch(API_URL);

        const telas = await respuesta.json();

        const tabla = document.getElementById("tablaTelas");

        tabla.innerHTML = "";

        telas.forEach(tela => {

            tabla.innerHTML += `
            <tr>
                <td>${tela.id_tela}</td>
                <td>${tela.nombre_tela}</td>
                <td>${tela.metros_tela}</td>
                <td>${tela.color_tela}</td>
                <td>${tela.calidad_tela}</td>
                <td>${tela.fecha_ingreso}</td>

                <td>

                    <button
                    class="btn btn-warning btn-sm"
                    onclick="editarDesdeTabla(${tela.id_tela})">
                    ✏️
                    </button>

                    <button
                    class="btn btn-danger btn-sm"
                    onclick="eliminarTela(${tela.id_tela})">
                    🗑️
                    </button>

                </td>
            </tr>
            `;

        });

    }
    catch(error){

        console.error(error);

        alert("Error al cargar inventario");

    }

}


// ======================================
// REGISTRAR NUEVA TELA
// ======================================

const formulario =
document.getElementById("formTela");

formulario.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const tela = {

        nombre_tela:
        document.getElementById("nombre_tela").value,

        metros_tela:
        document.getElementById("metros_tela").value,

        color_tela:
        document.getElementById("color_tela").value,

        calidad_tela:
        document.getElementById("calidad_tela").value,

        fecha_ingreso:
        document.getElementById("fecha_ingreso").value

    };

    if(
        !tela.nombre_tela ||
        !tela.metros_tela ||
        !tela.color_tela ||
        !tela.fecha_ingreso
    ){

        alert("Completa todos los campos");

        return;

    }

    await fetch(API_URL,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(tela)

    });

    alert("Tela agregada correctamente");

    formulario.reset();

    cargarTelas();

});


// ======================================
// BUSCAR POR ID
// ======================================

async function buscarPorID(){

    const id =
    document.getElementById("buscarID").value;

    if(!id){

        alert("Ingresa un ID");

        return;

    }

    try{

        const respuesta =
        await fetch(`${API_URL}/${id}`);

        if(!respuesta.ok){

            alert("No existe esa tela");

            return;

        }

        const tela =
        await respuesta.json();

        ultimaTelaBuscada = tela;

        mostrarResultado(tela);

    }
    catch(error){

        console.error(error);

        alert("Error al buscar");

    }

}


// ======================================
// BUSCAR POR NOMBRE
// ======================================

async function buscarPorNombre(){

    const nombre =
    document.getElementById("buscarNombre").value;

    if(!nombre){

        alert("Ingresa un nombre");

        return;

    }

    const respuesta =
    await fetch(`${API_URL}/nombre/${nombre}`);

    const telas =
    await respuesta.json();

    mostrarResultados(telas);

}


// ======================================
// MOSTRAR RESULTADO ID
// ======================================

function mostrarResultado(tela){

    document.getElementById("resultadoBusqueda").innerHTML = `

    <div class="alert alert-info">

        <h5>
        🧵 Tela encontrada
        </h5>

        <p><b>ID:</b> ${tela.id_tela}</p>
        <p><b>Nombre:</b> ${tela.nombre_tela}</p>
        <p><b>Metros:</b> ${tela.metros_tela}</p>
        <p><b>Color:</b> ${tela.color_tela}</p>
        <p><b>Calidad:</b> ${tela.calidad_tela}</p>
        <p><b>Fecha:</b> ${tela.fecha_ingreso}</p>

    </div>

    `;

}


// ======================================
// MOSTRAR RESULTADOS NOMBRE
// ======================================

function mostrarResultados(telas){

    const div =
    document.getElementById("resultadoBusqueda");

    div.innerHTML = "";

    if(telas.length === 0){

        div.innerHTML =
        "<div class='alert alert-warning'>No hay resultados</div>";

        return;

    }

    telas.forEach(tela=>{

        div.innerHTML += `

        <div class="alert alert-info">

            <b>${tela.nombre_tela}</b>

            <br>

            Metros:
            ${tela.metros_tela}

            <br>

            Color:
            ${tela.color_tela}

        </div>

        `;

    });

}


// ======================================
// EDITAR
// ======================================

async function editarDesdeTabla(id){

    const respuesta =
    await fetch(`${API_URL}/${id}`);

    const tela =
    await respuesta.json();

    document.getElementById("editID").value =
    tela.id_tela;

    document.getElementById("editNombre").value =
    tela.nombre_tela;

    document.getElementById("editMetros").value =
    tela.metros_tela;

    document.getElementById("editColor").value =
    tela.color_tela;

    document.getElementById("editCalidad").value =
    tela.calidad_tela;

    document.getElementById("editFecha").value =
    tela.fecha_ingreso;

    const modal =
    new bootstrap.Modal(
        document.getElementById("modalEditar")
    );

    modal.show();

}


// ======================================
// GUARDAR EDICION
// ======================================

async function guardarEdicion(){

    const id =
    document.getElementById("editID").value;

    const datos = {

        nombre_tela:
        document.getElementById("editNombre").value,

        metros_tela:
        document.getElementById("editMetros").value,

        color_tela:
        document.getElementById("editColor").value,

        calidad_tela:
        document.getElementById("editCalidad").value,

        fecha_ingreso:
        document.getElementById("editFecha").value

    };

    await fetch(`${API_URL}/${id}`,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(datos)

    });

    alert("Tela modificada correctamente");

    cargarTelas();

}


// ======================================
// ELIMINAR
// ======================================

async function eliminarTela(id){

    const confirmar =
    confirm("¿Deseas eliminar esta tela?");

    if(!confirmar){

        return;

    }

    await fetch(`${API_URL}/${id}`,{
        method:"DELETE"
    });

    alert("Tela eliminada");

    cargarTelas();

}


// ======================================
// PDF INVENTARIO COMPLETO
// ======================================

async function generarPDF(){

    const respuesta =
    await fetch(API_URL);

    const telas =
    await respuesta.json();

    const { jsPDF } =
    window.jspdf;

    const doc =
    new jsPDF();

    doc.text(
        "Reporte Inventario de Telas",
        20,
        20
    );

    doc.autoTable({

        startY:30,

        head:[[
            "ID",
            "Tela",
            "Metros",
            "Color",
            "Calidad",
            "Fecha"
        ]],

        body:telas.map(tela=>[
            tela.id_tela,
            tela.nombre_tela,
            tela.metros_tela,
            tela.color_tela,
            tela.calidad_tela,
            tela.fecha_ingreso
        ])

    });

    doc.save("inventario_telas.pdf");

}


// ======================================
// PDF POR ID
// ======================================

function generarPDFBusquedaID(){

    if(!ultimaTelaBuscada){

        alert("Primero busca una tela por ID");

        return;

    }

    const { jsPDF } =
    window.jspdf;

    const doc =
    new jsPDF();

    doc.text(
        "Reporte Individual de Tela",
        20,
        20
    );

    doc.autoTable({

        startY:30,

        head:[[
            "ID",
            "Nombre",
            "Metros",
            "Color",
            "Calidad",
            "Fecha"
        ]],

        body:[[
            ultimaTelaBuscada.id_tela,
            ultimaTelaBuscada.nombre_tela,
            ultimaTelaBuscada.metros_tela,
            ultimaTelaBuscada.color_tela,
            ultimaTelaBuscada.calidad_tela,
            ultimaTelaBuscada.fecha_ingreso
        ]]

    });

    doc.save(
        `tela_${ultimaTelaBuscada.id_tela}.pdf`
    );

}


// ======================================
// INICIO
// ======================================

cargarTelas();