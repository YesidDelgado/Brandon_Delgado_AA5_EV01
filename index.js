// 1. Importar la librería Express
const express = require('express');

// 2. Crear la aplicación
const app = express();

// 3. Middleware para leer JSON (ESTO EVITA EL ERROR QUE TENÍAS)
app.use(express.json());

// 4. Ruta para iniciar sesión
app.post('/login', (req, res) => {

  // 5. Extraer datos enviados desde Thunder Client
  const { usuario, password } = req.body;

  // 6. Validar usuario y contraseña
  if (usuario === 'admin' && password === '1234') {
    res.json({ mensaje: 'Autenticación satisfactoria' });
  } else {
    res.status(401).json({ mensaje: 'Error en la autenticación' });
  }
});

// 7. Levantar el servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});

// Ruta de registro de usuario
app.post('/registro', (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({
      mensaje: 'Datos incompletos'
    });
  }

  // Simulación de registro (sin base de datos)
  res.json({
    mensaje: 'Usuario registrado correctamente'
  });
});
