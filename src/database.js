import mongoose from "mongoose";

const url = 'mongodb+srv://admn:kevin123@cluster0.vvj55nu.mongodb.net/empleadosDB?retryWrites=true&w=majority&appName=Cluster0';

mongoose.set('bufferCommands', false);

const options = {
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
};

console.log('Intentando conectar a MongoDB...');
console.log('URL:', url.replace(/:[^:]*@/, ':****@'));

mongoose.connect(url, options)
  .then(() => {
    console.log('✅ DB conectada exitosamente a empleadosDB');
  })
  .catch((err) => {
    console.error('❌ Error de conexión a MongoDB:', err.message);
  });

// Eventos
mongoose.connection.on('disconnected', () => console.log('🔌 Desconectado de MongoDB'));
mongoose.connection.on('reconnected', () => console.log('🔄 Reconectado a MongoDB'));
mongoose.connection.on('error', (err) => console.error('💥 Error en MongoDB:', err));

export default mongoose;
