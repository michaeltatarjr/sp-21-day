type CheckRowProps = {
  id: string;
  label: string;
  detail?: string;
  checked: boolean;
  onChange: (id: string, checked: boolean) => void;
};

export function CheckRow({ id, label, detail, checked, onChange }: CheckRowProps) {
  return (
    <label className="check-row">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(id, event.target.checked)}
      />
      <span>
        <span className="check-label">{label}</span>
        {detail ? <span className="muted">{detail}</span> : null}
      </span>
    </label>
  );
}
