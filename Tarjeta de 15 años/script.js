document.addEventListener('DOMContentLoaded', () => {
  const btnIngresar = document.getElementById('btn-ingresar');
  const pantallaInicio = document.getElementById('pantalla-inicio');
  const contenidoTarjeta = document.getElementById('contenido-tarjeta');
  const audio = document.getElementById('musica-fiesta');

  // Activar música y mostrar tarjeta al hacer clic
  if (btnIngresar) {
    btnIngresar.addEventListener('click', () => {
      audio.muted = false;
      audio.play().catch(e => console.log("Reproducción bloqueada:", e));
      pantallaInicio.style.display = 'none';
      contenidoTarjeta.style.display = 'block';
    });
  }

  // Temporizador
  const fechaFiesta = new Date('December 13, 2025 21:00:00').getTime();

  function actualizarTemporizador() {
    const ahora = new Date().getTime();
    const diferencia = fechaFiesta - ahora;

    if (diferencia <= 0) {
      document.getElementById('temporizador').innerHTML = '<h3 style="color: #ffd700;">🎉 ¡Hoy es el gran día! 🎂</h3>';
      return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    document.getElementById('dias').textContent = dias.toString().padStart(2, '0');
    document.getElementById('horas').textContent = horas.toString().padStart(2, '0');
    document.getElementById('minutos').textContent = minutos.toString().padStart(2, '0');
    document.getElementById('segundos').textContent = segundos.toString().padStart(2, '0');
  }

  actualizarTemporizador();
  setInterval(actualizarTemporizador, 1000);
});