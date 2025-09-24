import { useState } from 'react'
import './App.css'

const initialTask = {
  id: Date.now(),
  title: 'Kanban',
  description: 'new',
  status: 'todo'
}

const initialColumns = [{
      name: 'To do',
      value: 'todo'
    }, 
    {
      name: 'In progress',
      value: 'progress'
    }, 
    {
      name: 'Done',
      value: 'done'
    }
  ]

const Task = ({task, setDraggedTask}) => {

  const handleDrag = () => {
    setDraggedTask(task)
  }

  return (
    <div className='task' draggable onDrag={handleDrag}>
      <h1>{task.title}</h1>
      <p>{task.description}</p>
    </div>
  )
}

const Column = ({ column, tasks, setTasks, setDraggedTask, draggedTask }) => {

  const [showAddTaskForm, setShowAddTaskForm] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState(null)
  const [newTaskDesc, setNewTaskDesc] = useState(null)

  const handleDrop = (e) => {
    const newStatus = e.target.getAttribute('data-status')
    setTasks(prev => {
      const copy = [...prev]
      copy.map(task => {
        console.log(task)
        console.log('d', draggedTask)
        if (task.id === draggedTask.id) {
          task.status = newStatus
        }

        return task
      })
      return copy
    })
    setDraggedTask(null)
  }

  const handleAddTask = () => {
    setShowAddTaskForm(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTasks(prev => [...prev, {id: Date.now(), title: newTaskTitle, description: newTaskDesc, status: column.value}])
    setNewTaskTitle(null)
    setNewTaskDesc(null)
    setShowAddTaskForm(false)
  }

  return (
    <div className='column' key={column.value} onDragOver={(e) => e.preventDefault()} onDrop={handleDrop} data-status={column.value}>
            {column.name}
            <div>
              {tasks.map(task => <Task key={task.id} task={task} setDraggedTask={setDraggedTask}/>)}
            </div>
            {showAddTaskForm && 
              <form onSubmit={handleSubmit}>
                  <label>
                    Title
                    <input type='text' onChange={(e) => setNewTaskTitle(e.target.value.trim())}></input>
                  </label>
                  <label>
                    Description
                    <input type='text' onChange={(e) => setNewTaskDesc(e.target.value.trim())}></input>
                  </label>
                  <button>Submit new task</button>
              </form>}
            {!showAddTaskForm && <button onClick={handleAddTask}>Add task</button>}
          </div>
  )
}

function App() {
  const [columns, setColumns] = useState(initialColumns)
  const [tasks, setTasks] = useState([initialTask])
  const [draggedTask, setDraggedTask] = useState(null)

  const renderColumns = columns.map(column => 
      <Column 
        key={column.value} 
        column={column} 
        tasks={tasks.filter(task => task.status === column.value)} 
        setTasks={setTasks} 
        draggedTask={draggedTask}
        setDraggedTask={setDraggedTask}/>)

  return (
    <>
      <button>Add column</button>
      <main>
        {renderColumns}
      </main>
    </>
      
  )
}

export default App
