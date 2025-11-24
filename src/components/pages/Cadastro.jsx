import Logo from '../Logo';
import InputField from '../InputField';
import Button from '../Button';
import { useState } from 'react';

import { criarUsuario } from '../../services/api';

function Cadastro() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      const response = await criarUsuario(formData);
      alert('Usuário criado com sucesso!');
    } catch (error) {
      alert('Erro ao criar usuário.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <Logo height={30}  width={30} />
      <h1 className="text-2xl font-bold mb-4">CADASTRO</h1>
      <InputField
        type='text'
        icon="bi-person"
        placeholder="NOME COMPLETO"
        value={formData.nome}
        onChange={handleChange}
        name="nome"
      />
      <InputField
        icon="bi-envelope"
        placeholder="E-MAIL"
        value={formData.email}
        onChange={handleChange}
        name="email"
      />
      <InputField
        icon="bi-lock"
        type={mostrarSenha ? "text" : "password"}
        placeholder="SENHA"
        value={formData.senha}
        onChange={handleChange}
        name="senha"
      />
      <div className="flex items-center w-full max-w-xs mb-4">
        <input
          type="checkbox"
          id="mostrarSenha"
          checked={mostrarSenha}
          onChange={() => setMostrarSenha(!mostrarSenha)}
          className="mr-2"
        />
        <label htmlFor="mostrarSenha" className="text-sm text-gray-600">
          mostrar senha
        </label>
      </div>
      <Button color="bg-blue-500 hover:bg-blue-600" onClick={handleSubmit}>
        ENVIAR
      </Button>
    </div>
  );
}

export default Cadastro;