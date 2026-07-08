function Navbar() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-8">

      <div className="flex items-center gap-3">

        <div className="w-9 h-9 rounded-lg border flex items-center justify-center">
          📊
        </div>

        <h1 className="font-bold text-xl">
          SkillSprint
        </h1>

      </div>

    </header>
  );
}

export default Navbar;