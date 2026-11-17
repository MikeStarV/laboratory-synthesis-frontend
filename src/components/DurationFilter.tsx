import { Button, Form } from 'react-bootstrap'

interface DurationFilterProps {
  duration: number
  disabled: boolean
  onDurationChange: (value: number) => void
  onApply: () => void
}

export function DurationFilter({ duration, disabled, onDurationChange, onApply }: DurationFilterProps) {
  return (
    <Form className="duration-filter" onSubmit={(event) => {
      event.preventDefault()
      onApply()
    }}>
      <Form.Label htmlFor="synthesis-duration">Максимальная длительность, мин</Form.Label>
      <output htmlFor="synthesis-duration">{duration}</output>
      <Form.Range id="synthesis-duration" min={0} max={90} value={duration} disabled={disabled}
        onChange={(event) => onDurationChange(event.currentTarget.valueAsNumber)} />
      <div className="range-marks" aria-hidden="true"><span>0</span><span>45</span><span>90</span></div>
      <Button type="submit" className="theme-button" disabled={disabled}>Применить</Button>
    </Form>
  )
}
