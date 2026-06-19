import { useState } from 'react'
import './styles.css'
import { InputTodo } from './components/inputTodo'
import { IncompleteArea } from './components/incompleteArea'
import { CompleteArea } from './components/completeArea'


export const Todo = () => {


  const [incompleteTodos, setIncompleteTodos] = useState([])
  const [completeTodos, setCompleteTodos] = useState([])
  const [todoText, setTodoText] = useState('')

  const onChangeTodoText = (e) => setTodoText(e.target.value)
  const onClickAddIncomplete = () => {
    if (todoText === '') return
    if (incompleteTodos.includes(todoText)) {
      alert('同じTODOが存在します')
      setTodoText('')
      return
    }
    const newTodos = [...incompleteTodos, todoText]
    if(newTodos.length > 5) {
      alert('5個までだよ')
      setTodoText('')
      return
    }
    setIncompleteTodos(newTodos)
    setTodoText('')
  }
  const onClickAddComplete = (index) => {
    const newTodos = [...completeTodos, incompleteTodos[index]]
    onClickDelete(index)
    if (newTodos.length > 10) newTodos.shift()
    setCompleteTodos(newTodos)
  }
  const onClickDelete = (index) => {
    const newTodos = [...incompleteTodos]
    newTodos.splice(index, 1)
    setIncompleteTodos(newTodos)
  }
  const onClickBackIncomplete = (index) => {
    const newTodos1 = [...incompleteTodos, completeTodos[index]]
    const newTodos2 = completeTodos.filter((todo) => todo !== completeTodos[index] )
    if (incompleteTodos.includes(completeTodos[index])) {
      alert('同じTODOが存在します')
      return
    }
    if(newTodos1.length > 5) {
      alert('5個までだよ')
      return
    }
      setCompleteTodos(newTodos2)
      setIncompleteTodos(newTodos1)
  }

  const onSubmitTodo = (e) => {
    e.preventDefault()
    onClickAddIncomplete()
  }

  const checkMaxTodo = (todos) => {
    return todos.length <= 5
  }
  return (
    <>
      <InputTodo
        todoText={todoText}
        onChangeTodoText={onChangeTodoText}
        onSubmitTodo={onSubmitTodo}
      />
      
      <IncompleteArea
        incompleteTodos={incompleteTodos}
        onClickAddComplete={onClickAddComplete}
        onClickDelete={onClickDelete}
      />

      <CompleteArea
        completeTodos={completeTodos}
        onClickBackIncomplete={onClickBackIncomplete}
      />
    </>
  )
}