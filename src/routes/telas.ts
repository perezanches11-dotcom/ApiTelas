import { Router } from 'express';
import Tela from '../models/Tela';

const router = Router();

// Obtener todas
router.get('/', async (req, res) => {
  const telas = await Tela.find();
  res.json(telas);
});

// Obtener una por ID
router.get('/:id', async (req, res) => {
  const tela = await Tela.findOne({ id_tela: Number(req.params.id) });
  tela ? res.json(tela) : res.status(404).json({ mensaje: "No encontrada" });
});

// Buscar por nombre
router.get('/nombre/:nombre', async (req, res) => {
  try {
    const telas = await Tela.find({ 
      nombre_tela: { $regex: req.params.nombre, $options: 'i' } 
    });
    res.json(telas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar por nombre" });
  }
});

// Crear tela (con lógica de ID segura para evitar duplicados)
router.post('/', async (req, res) => {
  try {
    const ultimaTela = await Tela.findOne().sort({ id_tela: -1 });
    const nuevoId = ultimaTela ? ultimaTela.id_tela + 1 : 1;
    
    const nuevaTela = new Tela({ ...req.body, id_tela: nuevoId });
    await nuevaTela.save();
    res.json(nuevaTela);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear la tela" });
  }
});

// Actualizar
router.put('/:id', async (req, res) => {
  const tela = await Tela.findOneAndUpdate(
    { id_tela: Number(req.params.id) }, 
    req.body, 
    { new: true }
  );
  res.json(tela);
});

// Eliminar
router.delete('/:id', async (req, res) => {
  await Tela.findOneAndDelete({ id_tela: Number(req.params.id) });
  res.json({ mensaje: "Tela eliminada" });
});

export = router;