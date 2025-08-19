import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseLine from "@mui/material/CssBaseline";
import { useState } from "react";
import { Button, Typography} from "@mui/material";
import {styled} from "@mui/system";
import "./App.css";

const darkTheme = createTheme ({
  palette: {
    mode:"dark",
    primary: {main: "#000"},
  }
});

const lightTheme = createTheme ({
  palette: {
    mode:"light",
    primary: {main: "#FFF"},
  }
});

const MyButton = styled(Button) ({
  background: 'linear-gradient(45deg, #e95bc1ff 30%, #e626c3ff 90%)',
  border: 0,
  borderRadius: 3,
  boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
  color: 'white',
  height: 48,
  padding: '0 30px',
  cursor: "pointer",
  "&:hover": {
    transform: "translateY(-1px)",
  },
});

function App(){
  const [theme, setTheme ] = useState(true)

  const toggleTheme =() => {
    setTheme((prev) => !prev);
  }
  return (
    <ThemeProvider theme={theme ? lightTheme : darkTheme}>
      <CssBaseLine />
      <Typography variant="h5" gutterBottom>
        <MyButton onClick={toggleTheme} >
          {theme ? "Change to darkTheme" : "Change to lightTheme"}
        </MyButton>
      </Typography>
    </ThemeProvider>

  )
}

export default App;