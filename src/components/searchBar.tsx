
type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="w-full">
      <input
        className="w-full rounded-xl border border-gray-300 px-4 py-2 outline-none focus:ring"
        placeholder="Search by product name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}