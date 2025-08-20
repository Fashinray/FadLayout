const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto p-6 grid sm:grid-cols-3 gap-8">
        <div>
          <h4 className="font-bold text-white mb-2">MyApp</h4>
          <p className="text-sm">A modern React + TS application.</p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Links</h4>
          <ul className="text-sm space-y-1">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-2">Social</h4>
          <div className="flex space-x-4">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 text-center text-xs">
        © {new Date().getFullYear()} MyApp — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
