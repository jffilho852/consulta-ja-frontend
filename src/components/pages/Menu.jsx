import { useNavigate } from 'react-router-dom';

function Menu() {
  const navigate = useNavigate(); // Inicializar o hook para navegação

  const handleSolicitarConsulta = () => {
    navigate('/marcar-consulta'); // Redirecionar para a página MarcarConsulta
  };

  const handleMinhasConsultas = () => {
    navigate('/minhas-consultas'); // Redirecionar para a página Minhas Consultas
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full flex items-center justify-between px-6 py-4 bg-blue-100">
        <i className="bi bi-person-circle text-4xl text-blue-700 border-2 border-blue-400 rounded-full"></i>
        <i className="bi bi-list text-4xl text-blue-700"></i>
      </div>
      <div className="flex flex-col items-center mt-20">
        <h1 className="text-2xl font-bold mb-6">MENU</h1>
        <div className="flex flex-col gap-8 w-full max-w-xs mx-auto">
          <button
            onClick={handleSolicitarConsulta} // Adicionar o evento de clique
            className="flex items-center bg-gray-200 rounded-xl px-4 py-3 shadow hover:bg-blue-100 transition"
          >
            <i className="bi bi-camera-reels text-2xl text-blue-600 mr-3"></i>
            <span className="font-semibold text-lg">Solicitar consulta</span>
          </button>
          <button
            onClick={handleMinhasConsultas} // Adicionar o evento de clique
            className="flex items-center bg-gray-200 rounded-xl px-4 py-3 shadow hover:bg-blue-100 transition"
          >
            <i className="bi bi-journal-text text-2xl text-indigo-600 mr-3"></i>
            <span className="font-semibold text-lg">Minhas consultas</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Menu;