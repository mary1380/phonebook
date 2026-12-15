export default function SearchBox({ defaultValue, placeholder }) {
  return (
    <form className="mb-6 flex gap-2">
      <input
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="grow rounded border border-gray-300 bg-white px-3 py-2 shadow text-xs md:text-base"
      />
      <button
        type="submit"
        className=" rounded-md bg-blue-600 px-3 py-2 font-semibold text-white hover:bg-blue-500 text-xs md:text-base"
      >
        جست‌وجو
      </button>
    </form>
  );
}
