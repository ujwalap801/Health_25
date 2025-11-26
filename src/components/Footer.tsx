import { FaYoutube, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-linear-to-b from-blue-300 via-white to-white text-black border-t border-gray-300 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* COPYRIGHT */}

          <h3 className="text-xl text-black font-bold">HealthIYO</h3>
        <span className="text-sm text-black hover:text-black transition-all">
          © 2025 Arupa AI Private Limited. All rights reserved.
        </span>

        {/* SOCIAL ICONS */}
        <div className="flex items-center gap-6 text-xl">
          <a href="#" className="hover:text-red-500 transition-all transform hover:scale-110">
            <FaYoutube />
          </a>
          <a href="#" className="hover:text-pink-400 transition-all transform hover:scale-110">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-blue-400 transition-all transform hover:scale-110">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-blue-600 transition-all transform hover:scale-110">
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* Glow Animation */}
      <style>{`
        @keyframes footerGlow {
          0% { opacity: 0.4; }
          50% { opacity: 1; }
          100% { opacity: 0.4; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;



