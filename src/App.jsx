import './App.css';
import TodoList from './components/TodoList';
import { createTheme,ThemeProvider  } from '@mui/material/styles';

// HOOKS 
import { useState } from "react";
import { TodosContext } from './contexts/TodosContext';



// UUID 
import { v4 as uuidv4 } from 'uuid';


const theme =createTheme({
  typography:{
fontFamily : ["Alexandria"]
  }
});

      const initialTodos = [
          { id: uuidv4(), title: "The first mission", details: "Details of the first mission", iscompleted: true },
          { id: uuidv4(), title: "The second mission", details: "Details of the second mission", iscompleted: false },
          { id: uuidv4(), title: "The third mission", details: "Details of the third mission", iscompleted: false }
      ];
function App() {

  
      const [todos, setTodos] = useState(initialTodos);
  return (
    <ThemeProvider theme={theme}>
    <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh", 
         marginTop:"50px"
      }}
    >
      <TodosContext.Provider value={{todos,setTodos }} > 
      <TodoList />
      </TodosContext.Provider>
    </div>
    </ThemeProvider>
  );
}

export default App;
