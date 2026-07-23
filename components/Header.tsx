export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-pink-200 h-24 flex items-end justify-between px-6 pb-4">

      <button className="text-white text-4xl">
        ☰
      </button>

      <div className="text-center text-white">

        <h1 className="text-3xl font-bold leading-none">
          RIIZE
        </h1>

        <p className="text-[10px] tracking-[2px] mt-1">
          OFFICIAL ONLINE STORE
        </p>

      </div>

      <button className="text-white text-3xl">
        🔍
      </button>

    </header>
  );
}
