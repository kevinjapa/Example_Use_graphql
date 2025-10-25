import { makeExecutableSchema } from "@graphql-tools/schema";
import { resolvers } from "./resolvers.js";

const typeDefs = `
  type Empleado {
    _id: ID
    codigoEmpleado: String
    nombre: String!
    cargo: String!
    departamento: String!
    sueldo: Float!
    fechaIngreso: String
    createdAt: String
    updatedAt: String
  }

  input EmpleadoInput {
    nombre: String!
    cargo: String!
    departamento: String!
    sueldo: Float!
  }

  type MutationResponse {
    success: Boolean!
    message: String!
    empleado: Empleado
  }

  type Query {
    empleados: [Empleado]
    empleadoPorId(id: ID!): Empleado
    empleadosPorDepartamento(departamento: String!): [Empleado]   # ← NUEVA QUERY
  }

  type Mutation {
    createEmpleado(input: EmpleadoInput): MutationResponse
    updateEmpleado(id: ID!, input: EmpleadoInput): MutationResponse
    deleteEmpleado(id: ID!): MutationResponse
  }
`;

export default makeExecutableSchema({
  typeDefs,
  resolvers,
});
