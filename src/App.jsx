import { useEffect, useState } from 'react'
import './App.css'
import TodoItem from './compnents/TodoItem'
import TodoForm from './compnents/TodoForm'
import { TodoProvider } from './contexts'

function App() {
  const [todos, setTodos] = useState([])
  
  const generateTodoId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  
  const addTodo=(todo)=>{
    const id = generateTodoId()
    setTodos((prev)=> [ {id, ...todo}, ...prev]);
  };
    const updateTodo=(id, todo)=>{
      setTodos((prev)=>prev.map((prevTodo)=>(
        prevTodo.id===id?todo:prevTodo
    )))
  }
  const deleteTodo=(id)=>{
    setTodos((prev)=>prev.filter((each)=>each.id!== id
    ))
  }

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    )
  }

useEffect(()=>{
   const todos=JSON.parse(localStorage.getItem("todosLs"))
   if(todos){
    setTodos(todos)
   }
},[])
useEffect(()=>{
  localStorage.setItem("todosLs",JSON.stringify(todos))
},[todos])

return (
    <>
    <TodoProvider value={{todos,addTodo,updateTodo, deleteTodo,toggleComplete}}> 
    <div className='bg-[#172842] min-h-screen py-8'>
      <div className='w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white'>
        <h1 className='text-2xl font-bold text-center mb-8 mt-2'>Manage Your Todos</h1>
        <div className='mb-4'>
          <TodoForm />
        </div>
        <div className="flex flex-wrap gap-y-3">
          {
            todos.map((todo)=>(
              <div key={todo.id} className='w-full '>
                <TodoItem todo={todo}/>
              </div>
        ))
          }
        </div>
      </div>

    </div>
    </TodoProvider>
    </>
  )
}

export default App
