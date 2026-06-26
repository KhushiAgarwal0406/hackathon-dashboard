import Button from "./Button";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5">
      <div className="text-xl font-bold text-indigo-600">
        StudyMate
      </div>

      <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
        <a href="#" className="hover:text-indigo-600">Features</a>
        <a href="#" className="hover:text-indigo-600">How it works</a>
        <a href="#" className="hover:text-indigo-600">Demo</a>
      </div>

      <Button>Get Started</Button>
    </nav>
  );
}

export default Navbar;