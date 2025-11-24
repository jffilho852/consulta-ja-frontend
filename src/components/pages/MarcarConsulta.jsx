import { useState } from 'react';
import InputField from '../InputField';
import Button from '../Button';
import { marcarConsulta } from '../../services/api';

function MarcarConsulta() {
  const [formData, setFormData] = useState({
    especialidade: '',
    data: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      const userId = localStorage.getItem('userId'); // Recupere o userId do localStorage
      const response = await marcarConsulta({ ...formData, userId }); // Envie o userId junto com os dados
      alert('Consulta marcada com sucesso!');
      console.log('Resposta do servidor:', response);
    } catch (error) {
      alert('Erro ao marcar consulta. Tente novamente.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Marcar Consulta</h1>
      <div className="w-full max-w-xs mb-4">
        <label htmlFor="especialidade" className="block text-sm font-medium text-gray-700 mb-2">
          Especialidade
        </label>
        <select
          id="especialidade"
          name="especialidade"
          value={formData.especialidade}
          onChange={handleChange}
          className="border border-gray-300 rounded px-3 py-2 w-full"
        >
          <option value="">Selecione uma especialidade</option>
          <option value="Cardiologista">Cardiologista</option>
          <option value="Dermatologista">Dermatologista</option>
          <option value="Pediatra">Pediatra</option>
          <option value="Ortopedista">Ortopedista</option>
          <option value="Ginecologista">Ginecologista</option>
        </select>
      </div>
      <InputField
        type="date"
        placeholder="Data da consulta"
        value={formData.data}
        onChange={handleChange}
        name="data"
      />
      <Button color="bg-blue-500 hover:bg-blue-600" onClick={handleSubmit}>
        Marcar Consulta
      </Button>
    </div>
  );
}

export default MarcarConsulta;