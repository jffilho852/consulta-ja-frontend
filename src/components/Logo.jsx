import logo from '../../public/logologo.png';

function Logo({ height = 12, width = 12 }) {
  return (
    <div className="flex justify-center mb-4">
      <img
        src={logo}
        alt="Logo"
        className={`h-${height} w-${width}`}
      />
    </div>
  );
}
export default Logo;