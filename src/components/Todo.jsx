
import React, { useContext } from 'react';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';

// ICONS
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


import { TodosContext } from "../contexts/TodosContext";


function Todo({ todo }) {
    const { todos, setTodos } = useContext(TodosContext)

    // old props function
    // function handlChangeClick() {
    //     handlChack(todo.id)

    // }
    function handlChangeClick() {
        const updatedTodos = todos.map((t) => {
            if (t.id == todo) {t.iscompleted = !t.iscompleted}
                 return t;
        })
        setTodos(updatedTodos)
    }



    return (
        <>
            <Card
                className='todoCard'
                sx={{
                    minWidth: 275,
                    backgroundColor: '#283593',
                    color: 'white',
                    marginTop: 5,

                }}
            >
                <CardContent>
                    <Grid container spacing={1}>
                        <Grid size={8}  >
                            <Typography variant="h5" sx={{ textAlign: "left" }}>{todo.title}</Typography>
                            <Typography variant="h6" sx={{ textAlign: "left" }}>{todo.details}</Typography>
                        </Grid>
                        {/* START ACTION BUTTONS */}
                        <Grid size={4} display="flex" justifyContent="space-around" alignItems="center" >

                            {/* START CHECK ICON BUTTON */}
                            <IconButton onClick={() => {
                                handlChangeClick();
                            }}
                                className='iconButton' aria-label="Check" style={{
                                    color: todo.iscompleted ? "white" : "#8bc34a",
                                    backgroundColor: todo.iscompleted ? "#8bc34a" : "white",
                                    border: "soild #8bc34a 3px"
                                }}>
                                <CheckIcon />
                            </IconButton>
                            {/* END CHECK ICON BUTTON */}



                            <IconButton className='iconButton' aria-label="Edit" style={{
                                color: "#1769aa", backgroundColor: "white", border: "soild #1769aa 3px"
                            }}>
                                <EditIcon />
                            </IconButton>



                            <IconButton className='iconButton' aria-label="Delete" style={{
                                color: "#b23c17", backgroundColor: "white", border: "soild #b23c17 3px"
                            }}>
                                <DeleteIcon />
                            </IconButton>


                        </Grid>
                        {/* END ACTION BUTTONS */}
                    </Grid>

                </CardContent>
            </Card>
        </>
    );
}

export default Todo;
