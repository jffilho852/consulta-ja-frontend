function InputField({ type = 'text', icon, placeholder, value, onChange, name }) {
  return (
    <div className="flex items-center w-full max-w-xs mb-4">
      <i className={`bi ${icon} mr-2`}></i>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange} // Certifique-se de que esta linha está presente
        name={name} // Adicione o atributo name para identificar o campo
        className="border border-gray-300 rounded px-3 py-2 w-full"
      />
    </div>
  );
}

export default InputField;