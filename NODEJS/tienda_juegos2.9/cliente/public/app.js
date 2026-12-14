const URL_API = 'http://localhost:3000/api/juegos'

const cajaError = document.getElementById('error')
const formulario = document.getElementById('formulario')
const total = document.getElementById('total')
const tbody = document.getElementById('juegos')

function mostrarError(mensaje) {
  cajaError.textContent = mensaje
  cajaError.classList.remove('d-none')
}

function ocultarError() {
  cajaError.classList.add('d-none')
}

async function cargar() {
  try {
    const respuesta = await fetch(URL_API)
    const juegos = await respuesta.json()
    total.textContent = `Total: ${juegos.length} juegos`
    tbody.innerHTML = ''
    for (const juego of juegos) {
      const fila = tbody.insertRow()
      // textContent: un título con HTML no se ejecuta
      fila.insertCell().textContent = juego.titulo
      fila.insertCell().textContent = juego.plataforma
      fila.insertCell().textContent = `${juego.precio} €`
      const boton = document.createElement('button')
      boton.textContent = 'Borrar'
      boton.className = 'btn btn-danger btn-sm'
      boton.dataset.id = juego._id
      fila.insertCell().append(boton)
    }
  } catch {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
}

// Añadir
formulario.addEventListener('submit', async e => {
  e.preventDefault()
  ocultarError()
  const datos = Object.fromEntries(new FormData(formulario))
  try {
    const respuesta = await fetch(URL_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })
    if (respuesta.status === 201) {
      formulario.reset()
      cargar()
    } else {
      const { error } = await respuesta.json()
      mostrarError(error)
    }
  } catch {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
})

// Borrar: un solo listener en el tbody
tbody.addEventListener('click', async e => {
  const id = e.target.dataset.id
  if (!id || !confirm('¿Borrar este juego?')) return
  ocultarError()
  try {
    const respuesta = await fetch(`${URL_API}/${id}`, { method: 'DELETE' })
    if (respuesta.status === 204) {
      cargar()
    } else {
      const { error } = await respuesta.json()
      mostrarError(error)
    }
  } catch {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
})

cargar()
