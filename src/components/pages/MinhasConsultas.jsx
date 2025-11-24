import { useEffect, useState } from 'react';
import { buscarConsultas } from '../../services/api';

function MinhasConsultas() {
  const [consultas, setConsultas] = useState([]);
  const userId = localStorage.getItem('userId'); // Recuperar o userId do localStorage

  useEffect(() => {
    const carregarConsultas = async () => {
      try {
        const response = await buscarConsultas(userId);
        setConsultas(response); // Atualizar o estado com as consultas retornadas
      } catch (error) {
        console.error('Erro ao carregar consultas:', error);
      }
    };

    carregarConsultas();
  }, [userId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Minhas Consultas</h1>
      {consultas.length > 0 ? (
        <ul className="w-full max-w-md">
          {consultas.map((consulta) => (
            <li
              key={consulta.id}
              className="border border-gray-300 rounded px-4 py-2 mb-2 bg-white shadow"
            >
              <p><strong>Especialidade:</strong> {consulta.especialidade}</p>
              <p><strong>Data:</strong> {consulta.data}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">Você não possui consultas agendadas.</p>
      )}
    </div>
  );
}

export default MinhasConsultas;