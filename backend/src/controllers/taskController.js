const pool = require('../config/db');

const listarTareas = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tareas ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const crearTarea = async (req, res) => {
    try {
        const { titulo, descripcion } = req.body;
        const result = await pool.query(
            'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2) RETURNING *',
            [titulo, descripcion]
        );
        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const actualizarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, descripcion, estado } = req.body;
        const result = await pool.query(
            'UPDATE tareas SET titulo = $1, descripcion = $2, estado = COALESCE($3, estado) WHERE id = $4 RETURNING *',
            [titulo, descripcion, estado ?? null, id]
        );
        res.json(result.rows[0]);

    }catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const eliminarTarea = async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM tareas WHERE id = $1', [id]);
        res.json({ message: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
    listarTareas,
    crearTarea,
    actualizarTarea,
    eliminarTarea
};


// docker compose up --build -d
// docker compose up

