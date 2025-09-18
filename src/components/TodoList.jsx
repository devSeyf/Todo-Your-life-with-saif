import React, { useContext } from "react";

// UUID 
import { v4 as uuidv4 } from 'uuid';

// Material 
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
// Components
import Todo from "./Todo";

// HOOKS 
import { useState } from "react";
import { TodosContext } from "../contexts/TodosContext";



function TodoList() {

    // const initialTodos = [   //at the app 
    //     { id: uuidv4(), title: "The first mission", details: "Details of the first mission", iscompleted: true },
    //     { id: uuidv4(), title: "The second mission", details: "Details of the second mission", iscompleted: false },
    //     { id: uuidv4(), title: "The third mission", details: "Details of the third mission", iscompleted: false }
    // ];

    // const [todos, setTodos] = useState(initialTodos); //at the app 

// use destructuring 
    // const value = useContext(TodosContext)
    // value.todos
    // value.setTodos
    
    const  {  todos,setTodos} = useContext(TodosContext)

    const [titleInput, setTitleInput] = useState("");


    // to todo
    // function handlChangeClick(todoId) {
    //     const updatedTodos = todos.map((t) => {
    //         if (t.id == todoId) {

    //             // if (t.iscompleted == true) {
    //             //     t.iscompleted = false;
    //             // } else {
    //             //     t.iscompleted = true
    //             // }
    //             t.iscompleted =!t.iscompleted

    //         }
    //         return t;
    //     })
    //     setTodos(updatedTodos)
    // }




    const handleAddClick = () => {

        const newTodo = {
            id: uuidv4(),
            title: titleInput,
            details: "",
            iscompleted: false
        }

        setTodos([...todos, newTodo])

        setTitleInput("")
    };
    const todosJsx = todos.map(task => (
        <Todo
            key={task.id}

            // Instead of sending data in this form
            // title={task.title}
            // details={task.details}
            // iscompleted={task.iscompleted}

            // Send everything as an item
            todo={task}

            // handlChack={handlChangeClick}

        />
    ))



    return (
        <Container maxWidth="sm">
            <Card sx={{ minWidth: 275, textAlign: "center" }}>
                <CardContent>
                    <Typography variant="h3">My Tasks</Typography>
                    <Divider />
                    {/* START FILTER BUTTONS */}
                    <ToggleButtonGroup
                        // value={alignment}
                        exclusive
                        // onChange={handleAlignment}
                        aria-label="text alignment"
                        style={{
                            marginTop: "30px",
                        }}
                    >
                        <ToggleButton>Everyone</ToggleButton>
                        <ToggleButton>The Achievement</ToggleButton>
                        <ToggleButton>Unfinished</ToggleButton>
                    </ToggleButtonGroup>
                    {/* END FILTER BUTTONS */}
                    {/* START TODOS */}

                    {todosJsx}
                    {/* END TODOS */}

                    {/* START INPUT ADD BUTOON */}
                    <Grid container spacing={1} style={{
                        marginTop: "20px"
                    }} >
                        <Grid size={8}
                            display="flex"
                            justifyContent="space-around"
                            alignItems="center"

                        >
                            <TextField
                                style={{
                                    width: "100%"
                                }}
                                id="outlined-basic"
                                label="Task title"
                                variant="outlined"
                                value={titleInput}
                                onChange={(e) => {
                                    setTitleInput(e.target.value)
                                }}
                            />
                        </Grid>
                        <Grid size={4} display="flex" justifyContent="space-around"
                            alignItems="center"
                        >
                            <Button onClick={handleAddClick} style={{
                                width: "100%", height: "100%"
                            }}
                                variant="contained">addition</Button>

                        </Grid>
                    </Grid>
                    {/* END INPUT ADD BUTOON */}
                </CardContent>
            </Card>
        </Container>
    );
}

export default TodoList;
