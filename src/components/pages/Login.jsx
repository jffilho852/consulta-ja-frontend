import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importar o hook para navegação
import InputField from '../InputField';
import Button from '../Button';
import { loginUsuario } from '../../services/api';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    senha: '',
  });

  const navigate = useNavigate(); // Inicializar o hook para navegação

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      const response = await loginUsuario(formData);
      alert('Login bem-sucedido!');
      localStorage.setItem('userId', response.userId); // Salvar o userId no localStorage
      navigate('/menu'); // Redirecionar para o menu
    } catch (error) {
      alert('Erro ao realizar login. Verifique suas credenciais.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">LOGIN</h1>
      <InputField
        type="email"
        icon="bi-envelope"
        placeholder="E-MAIL"
        value={formData.email}
        onChange={handleChange}
        name="email"
      />
      <InputField
        type="password"
        icon="bi-lock"
        placeholder="SENHA"
        value={formData.senha}
        onChange={handleChange}
        name="senha"
      />
      <Button color="bg-blue-500 hover:bg-blue-600" onClick={handleSubmit}>
        ENTRAR
      </Button>
    </div>
  );
}

export default Login;