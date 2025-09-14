import './App.css'

import Header from "./MyComponents/Header.jsx";
import Todos from './MyComponents/Todos.jsx';
import Footer from './MyComponents/Footer.jsx';
import AddTodo from './MyComponents/AddTodo.jsx';
import React, {useEffect, useState} from 'react';

function App() {
  let initTodo;
  if(localStorage.getItem("todos")===null){
    initTodo=[];
  }
  else{
    initTodo=JSON.parse(localStorage.getItem("todos"));
  }

  const onDelete=(todo)=>{
    console.log("i am ondelete of todo", todo);
    setTodos(todos.filter((e)=>{
      return e!==todo;
    }));
     localStorage.setItem("todos",JSON.stringify(todos));
    
  }

  const addTodo =(title,desc)=>{
    console.log("I am adding this todo",title,desc)
    let sno;
    if(todos.length===0){
      sno=0;
    }
    else{
     sno=todos[todos.length-1].sno+1;
    }
    const myTodo={
      title:title,
      desc:desc,
      sno:sno
    }
    setTodos([...todos,myTodo]);
    console.log(myTodo);
  }

  const[todos, setTodos]=useState(initTodo);

    useEffect(()=>{
      localStorage.setItem("todos",JSON.stringify(todos));
    },[todos]) 
    
  


  //  {
  //     sno:1,
  //     title:"Go to the market",
  //     desc: "you need to fo to the market to get  this job done1"
  //   },
  //   {
  //     sno:2,
  //     title:"go to the mall",
  //     desc: "you need to fo to the market to get  this job done2"
      
  //   },
  //       {
  //     sno:3,
  //     title:"go to the ghat",
  //     desc: "you need to fo to the market to get  this job done3"
      
  //   }
  return (

    <>
      <Header title="My Todos List" searchBar={false}/>
      <AddTodo addTodo={addTodo}/>
      <Todos todos={todos} onDelete={onDelete}/>
      <Footer/>
    </>
  );
}

export default App;
