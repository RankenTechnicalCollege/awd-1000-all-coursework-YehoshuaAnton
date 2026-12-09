import { useState, useEffect, useRef } from "react";

const TodoForm = props => {
  const [input, setInput] = useState(props.edit ? props.edit.value : "");

  const inputRef = useRef(null);

  useEffect(() => inputRef.current.focus());

  useEffect(() => {
    if (props.edit) {
      setInput(props.edit.value);
    }
  }, [props.edit]);

  const handleSubmit = e => {
    e.preventDefault();
    props.onSubmit({
      id: Math.floor(Math.random() * 10_000),
      text: input
    });
    setInput("");
  };

  const handleChange = e => {
    setInput(e.target.value);
  };

  return (
    <div>
      <form action="" className="todo-form" onSubmit={handleSubmit}>
        {props.edit ? (
          <>
            <input type="text" className="todo-input edit" placeholder="Update a task" value={input} name="text" onChange={handleChange} ref={inputRef} />
            <button type="submit" className="todo-button edit">Update</button>
          </>
        ) : (
          <>
            <input type="text" className="todo-input" placeholder="Add a todo" value={input} name="text" onChange={handleChange} ref={inputRef} />
            <button type="submit" className="todo-button">Add Todo</button>
          </>
        )}
      </form>
    </div>
  )
}

export default TodoForm;