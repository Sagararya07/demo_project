import { CITIES } from '../data/cities';

interface Props {
  id: string;
  value: string;
  onChange: (v: string) => void;
}

export function CitySelect({ id, value, onChange }: Props) {
  const countries = ['United States', 'India'] as const;
  return (
    <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Anywhere</option>
      {countries.map((c) => (
        <optgroup key={c} label={c}>
          {CITIES.filter((x) => x.country === c).map((x) => (
            <option key={x.id} value={x.id}>{x.name}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
