import { MASA, BASE_MASA } from './datos/factores.js';
import { convertir } from './logica/conversion.js';

const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString('es-CL', { maximumSignificantDigits: 10 });

for (const unidad of Object.keys(MASA)) {
  $('desde').add(new Option(unidad, unidad));
  $('hacia').add(new Option(unidad, unidad));
}
$('desde').value = 'kg';
$('hacia').value = 'g';

function convertirYMostrar() {
  const valor = parseFloat($('valor').value);
  const desde = $('desde').value;
  const hacia = $('hacia').value;
  const salida = $('resultado');

  if (isNaN(valor)) {
    salida.innerHTML = '<div class="alert alert-warning text-center">Ingresa un número válido.</div>';
    return;
  }

  const enBase = valor * MASA[desde];
  const r = convertir(valor, desde, hacia, MASA);

  salida.innerHTML = `
    <div class="card tarjeta text-center mb-3">
      <div class="card-body py-4">
        <div class="text-muted small mb-1">Resultado</div>
        <div class="resultado-valor">${fmt(r)} ${hacia}</div>
      </div>
    </div>

    <div class="card tarjeta">
      <div class="card-header bg-white fw-semibold">Procedimiento</div>
      <ul class="list-group list-group-flush">
        <li class="list-group-item">
          <strong>1.</strong> Pasar a la unidad base del S.I. (${BASE_MASA}):<br>
          ${fmt(valor)} ${desde} × ${fmt(MASA[desde])} ${BASE_MASA}/${desde} = ${fmt(enBase)} ${BASE_MASA}
        </li>
        <li class="list-group-item">
          <strong>2.</strong> Pasar de ${BASE_MASA} a ${hacia}:<br>
          ${fmt(enBase)} ${BASE_MASA} ÷ ${fmt(MASA[hacia])} ${BASE_MASA}/${hacia} = ${fmt(r)} ${hacia}
        </li>
      </ul>
    </div>`;
}

$('btn').addEventListener('click', convertirYMostrar);
$('valor').addEventListener('keydown', e => {
  if (e.key === 'Enter') convertirYMostrar();
});