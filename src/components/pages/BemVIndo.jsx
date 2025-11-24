import { Link } from 'react-router-dom';
import Logo from '../Logo'

function BemVindo() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen container mx-auto px-4 bg-gray-50">
      {/* Logo centralizada */}
      <img src={Logo} alt="Logo" className="h-30 mb-6" />
      {/* Mensagem de boas-vindas */}
      <h1 className="text-3xl font-bold mb-2">Bem-vindo ao Consulta Já!</h1>
      <p className="text-lg text-gray-700 mb-8 text-center max-w-md">
        Faça login para acessar sua conta e agendar consultas de forma rápida e fácil.
      </p>
      <Link to="/login" className="text-blue-500 hover:underline">
        Ir para Login
      </Link>
      <Link to="/cadastro" className="text-blue-500 hover:underline mt-2">
        Ir para Cadastro
      </Link>
      {/* Aqui você pode adicionar o formulário de login futuramente */}
    </div>
  );
}

export default BemVindo;