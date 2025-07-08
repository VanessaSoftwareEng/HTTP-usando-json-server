// GET - Consultas y filtrados

// 1. Obtener todos los usuarios registrados.
fetch("http://localhost:3000/usuarios")
  .then(res => res.json())
  .then(data => console.log("1. Todos los usuarios registrados:", data));

// 2. Obtener el usuario con ID = 1.
fetch("http://localhost:3000/usuarios/1")
  .then(res => res.json())
  .then(data => console.log("2. Usuario con ID 1:", data));

// 3. Filtrar usuarios cuyo nombre sea exactamente "Ana López".
fetch("http://localhost:3000/usuarios?nombre=Ana López")
  .then(res => res.json())
  .then(data => console.log("3. Usuarios con nombre 'Ana López':", data));

// 4. Buscar usuarios que tengan "gmail" en cualquier campo.
fetch("http://localhost:3000/usuarios?q=gmail")
  .then(res => res.json())
  .then(data => console.log("4. Usuarios que tienen 'gmail':", data));

// 5. Obtener las tareas asignadas al usuario con ID 1.
fetch("http://localhost:3000/usuarios/1/tareas")
  .then(res => res.json())
  .then(data => console.log("5. Tareas del usuario 1:", data));

// 6. Obtener solo las tareas con estado "pendiente".
fetch("http://localhost:3000/tareas?estado=pendiente")
  .then(res => res.json())
  .then(data => console.log("6. Tareas con estado pendiente:", data));

// 7. Obtener tareas con prioridad "alta" y ordenarlas por fecha de entrega ascendente.
fetch("http://localhost:3000/tareas?prioridad=alta&_sort=fechaEntrega&_order=asc")
  .then(res => res.json())
  .then(data => console.log("7. Tareas alta prioridad ordenadas por fecha:", data));

// 8. Obtener los primeros 3 usuarios registrados.
fetch("http://localhost:3000/usuarios?_limit=3")
  .then(res => res.json())
  .then(data => console.log("8. Primeros 3 usuarios:", data));

// 9. Obtener la segunda página de usuarios (5 por página).
fetch("http://localhost:3000/usuarios?_page=2&_limit=5")
  .then(res => res.json())
  .then(data => console.log("9. Página 2 con 5 usuarios:", data));

// 10. Obtener tareas donde el título contenga la palabra "Diseñar".
fetch("http://localhost:3000/tareas?titulo_like=Diseñar")
  .then(res => res.json())
  .then(data => console.log("10. Tareas con 'Diseñar':", data));

// 11. Excluir usuarios cuyo rol sea "admin".
fetch("http://localhost:3000/usuarios?rol_ne=admin")
  .then(res => res.json())
  .then(data => console.log("11. Usuarios que NO son admin:", data));

// 12. Obtener tareas cuya prioridad no sea "baja".
fetch("http://localhost:3000/tareas?prioridad_ne=baja")
  .then(res => res.json())
  .then(data => console.log("12. Tareas que no son baja prioridad:", data));

// 13. Obtener usuarios con edad mayor a 30 años.
fetch("http://localhost:3000/usuarios?edad_gt=30")
  .then(res => res.json())
  .then(data => console.log("13. Usuarios con edad > 30:", data));

// 14. Obtener usuarios con edad menor o igual a 25 años.
fetch("http://localhost:3000/usuarios?edad_lte=25")
  .then(res => res.json())
  .then(data => console.log("14. Usuarios con edad <= 25:", data));

// 15. Obtener tareas cuya fecha de entrega sea posterior al 2024-06-10.
fetch("http://localhost:3000/tareas?fechaEntrega_gt=2024-06-10")
  .then(res => res.json())
  .then(data => console.log("15. Tareas con fecha > 2024-06-10:", data));

// POST - Crear nuevos recursos

// 16. Crear un nuevo usuario con nombre, correo, rol y demás campos requeridos.
fetch("http://localhost:3000/usuarios", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    nombre: "Nuevo Usuario",
    correo: "nuevo@correo.com",
    rol: "user",
    edad: 26,
    activo: true,
    telefono: "3001234567"
  })
})
  .then(res => res.json())
  .then(data => console.log("16. Nuevo usuario creado:", data));

// 17. Crear una nueva tarea para el usuario con ID 3.
fetch("http://localhost:3000/tareas", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    titulo: "Diseñar componente",
    estado: "pendiente",
    prioridad: "alta",
    fechaEntrega: "2024-07-30",
    usuarioId: 3
  })
})
  .then(res => res.json())
  .then(data => console.log("17. Tarea creada para usuario 3:", data));

// PUT - Reemplazo completo de datos

// 18. Reemplazar completamente la información del usuario con ID 2.
fetch("http://localhost:3000/usuarios/2", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: 2,
    nombre: "Nombre Actualizado",
    correo: "nuevo@email.com",
    rol: "editor",
    edad: 40,
    activo: false,
    telefono: "3112223333"
  })
})
  .then(res => res.json())
  .then(data => console.log("18. Usuario actualizado por completo:", data));

// 19. Reemplazar todos los campos de una tarea (ID 1), incluida su asignación.
fetch("http://localhost:3000/tareas/1", {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    id: 1,
    titulo: "Tarea actualizada",
    estado: "completado",
    prioridad: "media",
    fechaEntrega: "2024-08-15",
    usuarioId: 2
  })
})
  .then(res => res.json())
  .then(data => console.log("19. Tarea actualizada completamente:", data));

// PATCH - Edición parcial

// 20. Cambiar el campo "activo" del usuario con ID 4 a false.
fetch("http://localhost:3000/usuarios/4", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ activo: false })
})
  .then(res => res.json())
  .then(data => console.log("20. Usuario 4 desactivado:", data));

// 21. Cambiar solo el "estado" de la tarea con ID 2 a "completado".
fetch("http://localhost:3000/tareas/2", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ estado: "completado" })
})
  .then(res => res.json())
  .then(data => console.log("21. Estado de tarea 2 cambiado:", data));

// 22. Actualizar únicamente el campo "telefono" del usuario con ID 5.
fetch("http://localhost:3000/usuarios/5", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ telefono: "3112223344" })
})
  .then(res => res.json())
  .then(data => console.log("22. Teléfono del usuario 5 actualizado:", data));

// 23. Cambiar la "prioridad" de una tarea sin modificar los demás campos.
fetch("http://localhost:3000/tareas/3", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prioridad: "media" })
})
  .then(res => res.json())
  .then(data => console.log("23. Prioridad de tarea 3 cambiada:", data));

// DELETE - Eliminar datos

// 24. Eliminar al usuario con ID 6.
fetch("http://localhost:3000/usuarios/6", {
  method: "DELETE"
})
  .then(() => console.log("24. Usuario con ID 6 eliminado"));

// 25. Eliminar la tarea con ID 3.
fetch("http://localhost:3000/tareas/3", {
  method: "DELETE"
})
  .then(() => console.log("25. Tarea con ID 3 eliminada"));