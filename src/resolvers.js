// import { empleados } from "./sample.js";

// export const resolvers = {
//   Query: {
//     saludar: (root, { name }, context) => {
//       return `Hola ${name}!`;
//     },
//     empleados: () => empleados,
//     departamento: (_, { nombre }) => {
//       return `Departamento: ${nombre}`;
//     }
//   },

//   Mutation: {
//     createEmpleado: (_, { input }) => {
//       input._id = empleados.length + 1;
//       empleados.push(input);
//       return input;
//     }
//   }
// };


// import Empleado from "./Empleado.js";

import { Empleado } from "./models/Empleado.js";

export const resolvers = {
  Query: {
    // Listar todos los empleados
    empleados: async () => await Empleado.find().sort({ createdAt: -1 }),

    // Buscar empleado por ID
    empleadoPorId: async (_, { id }) => await Empleado.findById(id),

    // NUEVA QUERY → Listar por departamento
    empleadosPorDepartamento: async (_, { departamento }) => {
      try {
        const lista = await Empleado.find({ departamento }).sort({ nombre: 1 });
        return lista;
      } catch (error) {
        console.error("Error al listar por departamento:", error);
        throw new Error("No se pudieron obtener los empleados del departamento");
      }
    },
  },

  Mutation: {
    createEmpleado: async (_, { input }) => {
      try {
        // Validar si ya existe un empleado con mismo nombre y departamento
        const existe = await Empleado.findOne({
          nombre: input.nombre,
          departamento: input.departamento,
        });

        if (existe) {
          return {
            success: false,
            message: `El empleado "${input.nombre}" ya existe en el departamento ${input.departamento}`,
            empleado: null,
          };
        }

        // Generar código tipo EMP-0001
        const total = await Empleado.countDocuments();
        const codigo = `EMP-${(total + 1).toString().padStart(4, "0")}`;

        // Crear y guardar el nuevo empleado
        const nuevoEmpleado = new Empleado({
          ...input,
          codigoEmpleado: codigo,
        });
        await nuevoEmpleado.save();

        return {
          success: true,
          message: `Empleado ${nuevoEmpleado.nombre} creado exitosamente con código ${codigo}`,
          empleado: nuevoEmpleado,
        };
      } catch (error) {
        console.error("Error al crear empleado:", error);
        return {
          success: false,
          message: "Ocurrió un error al crear el empleado",
          empleado: null,
        };
      }
    },

    updateEmpleado: async (_, { id, input }) => {
      try {
        const empleado = await Empleado.findByIdAndUpdate(id, input, {
          new: true,
        });
        if (!empleado)
          return {
            success: false,
            message: "Empleado no encontrado",
            empleado: null,
          };
        return {
          success: true,
          message: "Empleado actualizado correctamente",
          empleado,
        };
      } catch (error) {
        return {
          success: false,
          message: "Error al actualizar empleado",
          empleado: null,
        };
      }
    },

    deleteEmpleado: async (_, { id }) => {
      try {
        const eliminado = await Empleado.findByIdAndDelete(id);
        if (!eliminado)
          return {
            success: false,
            message: "Empleado no encontrado",
            empleado: null,
          };
        return {
          success: true,
          message: `Empleado ${eliminado.nombre} eliminado correctamente`,
          empleado: eliminado,
        };
      } catch (error) {
        return {
          success: false,
          message: "Error al eliminar empleado",
          empleado: null,
        };
      }
    },
  },
};
