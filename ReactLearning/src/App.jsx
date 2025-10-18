import {useState} from 'react';
function App(){
    const[todo,setTodo] = useState([{
        title : "Go to Gym",
        description : "Hit the gym regularly",
        done:false
    }])
    return(
        <div>
            <input id={"title"} type="text" placeholder="Title of the Tode"></input>
            <input id={"description"} type="text" placeholder={"Description of the Tode"}></input>
            <input id={"status"} type = "text" placeholder={"done or not"}></input>
            <button style={
                {
                    color:'red',borderStyle:'solid',borderColor:'yellow',backgroundColor:'pink'
                }
            } onClick={addTodo}>
                Add Todo
            </button>
            {
                todo.map((todo)=>(
                    <Todo  title={todo.title} description={todo.description} done={todo.done}/>
                ))
            }

        </div>
    );
    function Todo(props){
        return(
            <div>
                <h1>{props.title}</h1>
                <h2>{props.description}</h2>
                <h3>{props.done ? "Task is done" :"Task  is not done"}</h3>
            </div>

        )
    }
    function addTodo(){
        alert('The todo is added , Be relaxed Manav Bhai')
        let newArray = [];
        for(let i=0;i<todo.length;i++){
            newArray.push(todo[i]);
        }
        newArray.push({
            title: document.getElementById("title").value,
            description : document.getElementById("description").value,
            done : document.getElementById("status").value
        });
        setTodo(newArray);
    }
}
export default App;