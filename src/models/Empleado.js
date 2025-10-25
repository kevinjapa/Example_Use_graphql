import mongoose from "mongoose";

const EmpleadoSchema = new mongoose.Schema(
  {
    codigoEmpleado: { type: String, unique: true },
    nombre: { type: String, required: true },
    cargo: { type: String, required: true },
    departamento: { type: String, required: true },
    sueldo: { type: Number, required: true },
    fechaIngreso: { type: Date, default: Date.now }
  },
  {
    timestamps: true
  }
);

export const Empleado = mongoose.model("Empleado", EmpleadoSchema);
