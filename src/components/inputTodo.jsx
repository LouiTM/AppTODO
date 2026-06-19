
export const InputTodo = (props) => {
    const { todoText, onChangeTodoText, onSubmitTodo } = props
    return (
        <div className='input-area'>
        <form onSubmit={onSubmitTodo}>
          <input placeholder='TODOを入力' value={todoText} onChange={onChangeTodoText}/>
          <button type='submit'>追加</button>
        </form>
      </div>
    )
}