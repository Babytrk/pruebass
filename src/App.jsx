import React, { useState, useEffect } from 'react';
import './App.css'; // Asegúrate de tener el CSS aquí

// --- COMPONENTE: FORMULARIO (Crear Nota) ---
const NoteForm = ({ addNote }) => {
  // Estados locales para el formulario 
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  // El status inicia por defecto en "pendiente" [cite: 9]
  const [status, setStatus] = useState('pendiente');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación mínima: no permitir campos vacíos 
    if (!title.trim() || !content.trim()) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    // Crear el objeto nota
    const newNote = {
      id: Date.now(), // ID único basado en tiempo
      title,
      content,
      status
    };

    // Enviar nota al componente padre
    addNote(newNote);

    // Limpieza del formulario automáticamente [cite: 14]
    setTitle('');
    setContent('');
    setStatus('pendiente');
  };

  return (
    <div className="lateral">
      <h2>Nueva Nota</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título de la nota"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        <textarea
          placeholder="Contenido de la nota..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        {/* Selector de estatus (requerido por rúbrica) */}
        <select 
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
            style={{ padding: '0.7rem', borderRadius: '8px', border: '1px solid #ccc' }}
        >
          <option value="pendiente">Pendiente</option>
          <option value="en proceso">En Proceso</option>
          <option value="completada">Completada</option>
        </select>

        <input type="submit" value="Agregar Nota" />
      </form>
    </div>
  );
};

// --- COMPONENTE: ÍTEM DE NOTA INDIVIDUAL ---
const NoteItem = ({ note, deleteNote, updateNote }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);
  const [editStatus, setEditStatus] = useState(note.status);

  // Manejar la edición (requisito implícito en rúbrica: modificar )
  const handleEdit = (e) => {
    e.preventDefault();
    updateNote(note.id, { 
        ...note, 
        title: editTitle, 
        content: editContent, 
        status: editStatus 
    });
    setIsEditing(false);
  };

  return (
    <div className="nota-item">
      {!isEditing ? (
        <>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <p><small><strong>Estado:</strong> {note.status}</small></p>
          <div style={{ marginTop: '10px' }}>
            <button onClick={() => setIsEditing(true)} style={{ background: '#f39c12' }}>Editar</button>
            {/* Botón para eliminar nota individual  */}
            <button onClick={() => deleteNote(note.id)}>Eliminar</button>
          </div>
        </>
      ) : (
        // Formulario de edición usando la clase .edit_form del CSS
        <form className="edit_form" onSubmit={handleEdit}>
          <input 
            type="text" 
            value={editTitle} 
            onChange={(e) => setEditTitle(e.target.value)} 
          />
          <textarea 
            value={editContent} 
            onChange={(e) => setEditContent(e.target.value)} 
          />
          <select 
            value={editStatus} 
            onChange={(e) => setEditStatus(e.target.value)}
            style={{ padding: '0.5rem', marginBottom: '0.5rem' }}
          >
            <option value="pendiente">Pendiente</option>
            <option value="en proceso">En Proceso</option>
            <option value="completada">Completada</option>
          </select>
          <div>
            <button type="submit" style={{ background: '#27ae60' }}>Guardar</button>
            <button onClick={() => setIsEditing(false)} style={{ background: '#7f8c8d' }}>Cancelar</button>
          </div>
        </form>
      )}
    </div>
  );
};

// --- COMPONENTE PRINCIPAL ---
function App() {
  // Inicializar estado desde localStorage o array vacío [cite: 13, 42]
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  // useEffect para guardar en localStorage cada vez que 'notes' cambie 
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // Función para agregar nota
  const addNote = (note) => {
    // Actualización en tiempo real añadiendo al inicio del array [cite: 15]
    setNotes([note, ...notes]);
  };

  // Función para eliminar nota [cite: 50]
  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  // Función para actualizar nota (para cumplir con rúbrica de modificación)
  const updateNote = (id, updatedNote) => {
    const updatedNotes = notes.map((note) => 
        note.id === id ? updatedNote : note
    );
    setNotes(updatedNotes);
  };

  return (
    <div className="layout">
      {/* Cabecera */}
      <header className="header">
        <h1>Gestión de Notas</h1>
      </header>

      {/* Contenido Principal: Listado de Notas */}
      <main className="content">
        <h2>Mis Notas</h2>
        {notes.length === 0 ? (
          <p style={{ color: '#777' }}>No hay notas guardadas. ¡Agrega una nueva!</p>
        ) : (
          notes.map((note) => (
            <NoteItem 
              key={note.id} 
              note={note} 
              deleteNote={deleteNote} 
              updateNote={updateNote}
            />
          ))
        )}
      </main>

      {/* Barra Lateral: Formulario */}
      <NoteForm addNote={addNote} />

      {/* Pie de Página */}
      <footer className="footer">
        <p>&copy; 2025 - Examen Parcial 1 - Programación Web II</p>
      </footer>
    </div>
  );
}

export default App;