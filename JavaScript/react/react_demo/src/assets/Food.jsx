import { useState } from 'react'

const Food = () => {
  const [food, setFood] = useState("Grape");
  const food1 = "Orange",
    food2 = "Banana";
  return (
    <div>
      <ul>
        <li>Apple</li>
        <li>{food1}</li>
        <li>{food2.toUpperCase()}</li>
        <li>{food}</li>
      </ul>
      <button type="button" onClick={() => setFood("Strawberry")}>Click Here</button>
    </div>
  )
}

export default Food