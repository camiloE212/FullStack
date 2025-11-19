const express = require('express');
const router = express.Router();
const {listarTareas, crearTarea, actualizarTarea, eliminarTarea} = require('../controllers/taskController');


router.get('/tasks', listarTareas);
router.post('/tasks', crearTarea);
router.put('/tasks/:id', actualizarTarea);
router.delete('/tasks/:id', eliminarTarea);

module.exports = router;
