function registrarUsuario() {
  const nombre = document.querySelector('input[type="text"]').value;
  const correo = document.querySelector('input[type="email"]').value;

  if (nombre === '' || correo === '') {
    alert('Por favor complete nombre y correo');
    return;
  }

  document.getElementById('mostrarNombre').textContent = nombre;
  document.getElementById('mostrarCorreo').textContent = correo;

  alert('Usuario registrado correctamente');
}
