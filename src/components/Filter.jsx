import { useState } from 'react'
import { Form } from 'react-bootstrap'

const PriceRange = () => {
  const [max, setMax] = useState(15)

  return (
    <Form.Group controlId="priceRange">
      <Form.Label>
        Max price: <strong>{max} €</strong>
      </Form.Label>
      <Form.Range
        min={0}
        max={100}
        step={1}
        value={max}
        onChange={(e) => setMax(Number(e.target.value))}
      />
      <div className="d-flex justify-content-between small text-muted">
        <span>0</span>
        <span>100</span>
      </div>
    </Form.Group>
  )
}
export default PriceRange;

