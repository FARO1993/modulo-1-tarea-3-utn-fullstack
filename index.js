class Tarea {
  constructor(id, titulo) {
    this.id = id;
    this.titulo = titulo;
    this.completada = false;
  }

  toggleEstado() {
    this.completada = !this.completada;
  }
}

class GestorTareas {
  constructor() {
    this.tareas = [];
  }

  agregarTarea(titulo) {
    const id = this.tareas.length + 1;
    const nuevaTarea = new Tarea(id, titulo);
    this.tareas.push(nuevaTarea);
  }

  listarTareas() {
    console.log('\n📋 Lista de tareas:');
    this.tareas.forEach((tarea) => {
      const estado = tarea.completada ? '✅' : '⬜';
      console.log(`  ${estado} [${tarea.id}] ${tarea.titulo}`);
    });
  }

  buscarPorTitulo(titulo) {
    return this.tareas.find(
      (tarea) => tarea.titulo.toLowerCase() === titulo.toLowerCase()
    );
  }

  listarCompletadas() {
    return this.tareas.filter((tarea) => tarea.completada === true);
  }
}

function cargarTareas() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        'Estudiar clases en JavaScript',
        'Practicar métodos de array',
        'Leer documentación de Promises',
      ]);
    }, 2000);
  });
}

function cargarUsuarios() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nombre: 'Ana García' },
        { id: 2, nombre: 'Luis Pérez' },
      ]);
    }, 1500);
  });
}

async function main() {
  const gestor = new GestorTareas();

  console.log('⏳ Cargando tareas...');

  const [tareasIniciales, usuariosIniciales] = await Promise.all([
    cargarTareas(),
    cargarUsuarios(),
  ]);

  tareasIniciales.forEach((titulo) => gestor.agregarTarea(titulo));

  console.log('\n✅ Tareas cargadas correctamente');
  console.log('👥 Usuarios cargados:', usuariosIniciales.map((u) => u.nombre).join(', '));

  gestor.listarTareas();

  gestor.tareas[0].toggleEstado();
  gestor.tareas[2].toggleEstado();

  gestor.agregarTarea('Entregar tarea de JS avanzado');
  console.log('\n➕ Nueva tarea agregada. Lista actualizada:');
  gestor.listarTareas();

  const encontrada = gestor.buscarPorTitulo('Practicar métodos de array');
  console.log(
    '\n🔍 Búsqueda por título "Practicar métodos de array":',
    encontrada ? `encontrada — completada: ${encontrada.completada}` : 'no encontrada'
  );

  const completadas = gestor.listarCompletadas();
  console.log(`\n🏁 Tareas completadas (${completadas.length}):`);
  completadas.forEach((t) => console.log(`  ✅ [${t.id}] ${t.titulo}`));

  const titulos = gestor.tareas.map((t) => t.titulo);
  console.log('\n🗂️  Títulos de todas las tareas (via map):', titulos);
}

main();