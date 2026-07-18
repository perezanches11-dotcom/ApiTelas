import mongoose, { Schema, Document } from 'mongoose';

export interface ITela extends Document {
  id_tela: number;
  nombre_tela: string;
  metros_tela: number;
  color_tela: string;
  calidad_tela: string;
  fecha_ingreso: string;
}

const TelaSchema: Schema = new Schema({
  id_tela: { type: Number, required: true, unique: true },
  nombre_tela: { type: String, required: true },
  metros_tela: { type: Number, required: true },
  color_tela: { type: String, required: true },
  calidad_tela: { type: String, required: true },
  fecha_ingreso: { type: String, required: true }
});

export default mongoose.model<ITela>('Tela', TelaSchema);