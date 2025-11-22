const formulario = document.forms["frmRegistro"];
const button = document.forms["frmRegistro"].elements["btnRegistro"];
const modal = new bootstrap.Modal(document.getElementById("idModal"), {});
const bodyModal = document.getElementById("idBodyModal");

const recorrerFormulario = function () {
    const nombres = document.getElementById("idNombre");
    const apellidos = document.getElementById("idApellidos");
    const fechaNac = document.getElementById("idFechaNac");
    const correo = document.getElementById("idCorreo");
    const pass = document.getElementById("idPassword");
    const passRep = document.getElementById("idPasswordRepetir");
    const pais = document.getElementById("idCmPais");
    const archivo = document.getElementById("idArchivo");

    const intereses = [
        document.getElementById("idCkProgramacion"),
        document.getElementById("idCkBD"),
        document.getElementById("idCkRedes"),
        document.getElementById("idCkSeguridad")
    ];

    const carreras = document.querySelectorAll('input[name="idRdCarrera"]');

    const camposObligatorios = [
        { el: nombres, nombre: "Nombres" },
        { el: apellidos, nombre: "Apellidos" },
        { el: fechaNac, nombre: "Fecha de nacimiento" },
        { el: correo, nombre: "Correo electrónico" },
        { el: pass, nombre: "Contraseña" },
        { el: passRep, nombre: "Repetir contraseña" }
    ];

    for (let c of camposObligatorios) {
        if (!c.el.value.trim()) {
            alert(`El campo "${c.nombre}" no puede ir vacío`);
            c.el.focus();
            return;
        }
    }

    const hoy = new Date();
    const fechaUsuario = new Date(fechaNac.value);
    if (fechaUsuario > hoy) {
        alert("La fecha de nacimiento no puede ser mayor a la fecha actual");
        fechaNac.focus();
        return;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo.value)) {
        alert("El correo electrónico no tiene un formato válido");
        correo.focus();
        return;
    }

    if (pass.value !== passRep.value) {
        alert("Las contraseñas no coinciden");
        passRep.focus();
        return;
    }

    const interesesSeleccionados = intereses.filter(i => i && i.checked);
    if (interesesSeleccionados.length === 0) {
        alert("Debe seleccionar al menos un interés");
        return;
    }

    let carreraSeleccionada = null;
    carreras.forEach(r => {
        if (r.checked) {
            carreraSeleccionada = r;
        }
    });
    if (!carreraSeleccionada) {
        alert("Debe seleccionar una carrera");
        return;
    }

    if (pais.selectedIndex === 0) {
        alert("Debe seleccionar un país de origen");
        pais.focus();
        return;
    }

    bodyModal.innerHTML = "";

    const tabla = document.createElement("table");
    tabla.className = "table table-striped";

    const tbody = document.createElement("tbody");

    const agregarFila = (etiqueta, valor) => {
        const tr = document.createElement("tr");
        const td1 = document.createElement("td");
        const td2 = document.createElement("td");

        td1.textContent = etiqueta;
        td2.textContent = valor;

        tr.appendChild(td1);
        tr.appendChild(td2);
        tbody.appendChild(tr);
    };

    agregarFila("Nombres", nombres.value);
    agregarFila("Apellidos", apellidos.value);
    agregarFila("Fecha de nacimiento", fechaNac.value);
    agregarFila("Correo electrónico", correo.value);

    const textoCarrera = carreraSeleccionada.nextElementSibling
        ? carreraSeleccionada.nextElementSibling.textContent
        : carreraSeleccionada.id;
    agregarFila("Carrera", textoCarrera);

    const interesesTexto = interesesSeleccionados
        .map(i => (i.nextElementSibling ? i.nextElementSibling.textContent : i.id))
        .join(", ");
    agregarFila("Intereses", interesesTexto);

    const textoPais = pais.options[pais.selectedIndex].text;
    agregarFila("País de origen", textoPais);

    if (archivo.value) {
        const nombreArchivo = archivo.value.split("\\").pop();
        agregarFila("Avatar", nombreArchivo);
    }

    tabla.appendChild(tbody);
    bodyModal.appendChild(tabla);

    modal.show();
};

button.onclick = () => {
    recorrerFormulario();
};
