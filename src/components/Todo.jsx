import React, { useContext, useState } from 'react';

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


// MODEL DIALOG
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';



function Todo({ todo }) {
    const { todos, setTodos } = useContext(TodosContext)
    const [ showDeleteDialog, setShowDeleteDialog ] = useState(false)

    // EVENT HANDLERS
    function handleChangeClick() {
        const updatedTodos = todos.map((t) =>
            t.id === todo.id ? { ...t, iscompleted: !t.iscompleted } : t
        );
        setTodos(updatedTodos);
    }


  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  function handleClose() {
    setShowDeleteDialog(false);
  }
  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t)=> {
        return t.id !=todo.id
    })
    setTodos(updatedTodos)
}

    // EVENT HANDLERS
    return (
        <>
            {/* DELETE MODAL */}
            <Dialog
                open={showDeleteDialog}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    Are you sure you want to delete the task?
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        You cannot undo the deletion once it is completed.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} >No </Button>
                    <Button autoFocus onClick={handleDeleteConfirm}>
                        Yes
                    </Button>
                </DialogActions>
            </Dialog>
            {/* DELETE MODAL */}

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
                                handleChangeClick();
                            }}
                                className='iconButton' aria-label="Check" style={{
                                    color: todo.iscompleted ? "white" : "#8bc34a",
                                    backgroundColor: todo.iscompleted ? "#8bc34a" : "white",
                                    border: "solid #8bc34a 3px"
                                }}>
                                <CheckIcon />
                            </IconButton>
                            {/* END CHECK ICON BUTTON */}



                            <IconButton className='iconButton' aria-label="Edit" style={{
                                color: "#1769aa", backgroundColor: "white", border: "solid #1769aa 3px"
                            }}>
                                <EditIcon />
                            </IconButton>


                            {/* DELETE BUTTON */}
                            <IconButton className='iconButton' aria-label="Delete" style={{
                                color: "#b23c17", backgroundColor: "white", border: "solid #b23c17 3px"
                            }}
                                onClick={handleDeleteClick}
                            >
                                {/* DELETE BUTTON */}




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
