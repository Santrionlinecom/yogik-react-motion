import * as m from 'motion/react-m'
import Icon from './Icon'

type Props = { id: string; label: string; value: number; min: number; max: number; onChange: (v: number) => void; unit: string; error?: string }

// Penghitung − / + dengan nilai yang dibacakan pembaca layar.
export default function Stepper({ id, label, value, min, max, onChange, unit, error }: Props) {
  const errId = `${id}-err`
  return (
    <div className="field">
      <span className="label" id={`${id}-label`}>{label}</span>
      <div className={`stepper ${error ? 'is-invalid' : ''}`} role="group" aria-labelledby={`${id}-label`} aria-describedby={error ? errId : undefined}>
        <m.button
          type="button"
          id={`${id}-minus`}
          whileTap={{ scale: 0.88 }}
          aria-label={`Kurangi ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Icon name="minus" size={18} />
        </m.button>
        <output id={`${id}-val`} aria-live="polite">
          {value} <span>{unit}</span>
        </output>
        <m.button
          type="button"
          id={`${id}-plus`}
          whileTap={{ scale: 0.88 }}
          aria-label={`Tambah ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Icon name="plus" size={18} />
        </m.button>
      </div>
      {error && <p className="err" id={errId}>{error}</p>}
    </div>
  )
}
