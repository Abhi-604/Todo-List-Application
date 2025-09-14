
import React from 'react';
import TodoItem from './TodoItem';

const Todos = (props) => {
  let myStyle={
    minHeight:"100vh"
  }
  return (
    <div className='container my-3'style={myStyle}>
      <h3 className='my-3'>Todo List</h3>
      {props.todos.length === 0
        ? "No Todos to display"
        : props.todos.map((todo) => (
            <TodoItem key={todo.sno} todo={todo} onDelete={()=>props.onDelete(todo)}/>
          ))}
    </div>
  );
};

export default Todos;
