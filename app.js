function nombreDueno(duenoId) {
  const d = duenos.find(x => x.dueno_id === duenoId);
  return d ? `${d.nombre} ${d.apellido}` : 'Sin dueño';
}

function renderMascotas() {
  const texto = document.getElementById('buscarMascota').value.trim().toLowerCase();
  const especie = document.getElementById('filtroEspecie').value;
  const tbody = document.getElementById('tablaMascotas');
  tbody.innerHTML = '';

  const filtradas = mascotas.filter(m =>
    m.nombre.toLowerCase().includes(texto) &&
    (especie === '' || m.especie === especie)
  );

  if (filtradas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No se encontraron mascotas.</td></tr>';
    return;
  }

  filtradas.forEach(m => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${m.mascota_id}</td>
      <td>${m.nombre}</td>
      <td>${m.especie}</td>
      <td>${m.edad}</td>
      <td>${nombreDueno(m.dueno_id)}</td>`;
    tbody.appendChild(tr);
  });
}

function renderDuenos() {
  const texto = document.getElementById('buscarDueno').value.trim().toLowerCase();
  const tbody = document.getElementById('tablaDuenos');
  tbody.innerHTML = '';

  const filtrados = duenos.filter(d => d.apellido.toLowerCase().includes(texto));

  if (filtrados.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No se encontraron dueños.</td></tr>';
    return;
  }

  filtrados.forEach(d => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${d.dueno_id}</td>
      <td>${d.nombre}</td>
      <td>${d.apellido}</td>
      <td>${d.email}</td>
      <td>${d.telefono}</td>`;
    tbody.appendChild(tr);
  });
}

function cargarSelectDuenos() {
  const select = document.getElementById('dueno_id');
  select.innerHTML = '<option value="">— Elegir —</option>';
  duenos.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.dueno_id;
    opt.textContent = `${d.nombre} ${d.apellido}`;
    select.appendChild(opt);
  });
}

function validarFormulario(datos) {
  const errores = [];
if (datos.nombre === '') errores.push('El nombre de la mascota no puede estar vacío.');
  if (!['Perro','Gato','Ave','Conejo','Tortuga','Hamster','Exotico'].includes(datos.especie)) errores.push('Elegí una especie válida.');
  if (!Number.isInteger(datos.edad) || datos.edad < 0 || datos.edad > 30) errores.push('La edad debe ser un entero entre 0 y 30.');
  if (!datos.dueno_id) errores.push('Elegí un dueño.');
  return errores;
}

document.getElementById('formMascota').addEventListener('submit', function (e) {
  e.preventDefault();
  const msg = document.getElementById('mensajeForm');

  const datos = {
    mascota_id: parseInt(document.getElementById('mascota_id').value, 10),
    nombre: document.getElementById('nombre').value.trim(),
    especie: document.getElementById('especie').value,
    edad: parseInt(document.getElementById('edad').value, 10),
    dueno_id: parseInt(document.getElementById('dueno_id').value, 10)
  };

  const errores = validarFormulario(datos);
  if (errores.length > 0) {
    msg.className = 'mensaje error';
    msg.textContent = errores.join(' ');
    return;
  }

  mascotas.push(datos);
  renderMascotas();
  this.reset();
  msg.className = 'mensaje ok';
  msg.textContent = 'Mascota registrada correctamente.';
});

// --- Eventos e inicio ---
document.getElementById('buscarMascota').addEventListener('input', renderMascotas);
document.getElementById('filtroEspecie').addEventListener('change', renderMascotas);
document.getElementById('buscarDueno').addEventListener('input', renderDuenos);

cargarSelectDuenos();
renderMascotas();
renderDuenos();

function proximoIdMascota() {
  if (mascotas.length === 0) return 1;
  return Math.max(...mascotas.map(m => m.mascota_id)) + 1;
}

document.getElementById('formMascota').addEventListener('submit', function (e) {
  e.preventDefault();
  const msg = document.getElementById('mensajeForm');

  const datos = {
    mascota_id: proximoIdMascota(),   // se asigna solo, no viene del form
    nombre: document.getElementById('nombre').value.trim(),
    especie: document.getElementById('especie').value,
    edad: parseInt(document.getElementById('edad').value, 10),
    dueno_id: parseInt(document.getElementById('dueno_id').value, 10)
  };

  const errores = validarFormulario(datos);
  if (errores.length > 0) {
    msg.className = 'mensaje error';
    msg.textContent = errores.join(' ');
    return;
  }

  mascotas.push(datos);
  renderMascotas();
  this.reset();
  msg.className = 'mensaje ok';
  msg.textContent = `Mascota registrada con ID ${datos.mascota_id}.`;
});
