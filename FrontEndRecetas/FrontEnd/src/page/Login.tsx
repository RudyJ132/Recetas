import React from 'react';
import { TextField, Button, Card, Typography, FormControlLabel, Checkbox, Box } from '@mui/material';

import { useNavigate } from 'react-router-dom';

interface FormFieldTypes {
  email: string;
  password: string;
}

function Login() {
  const navigate = useNavigate();


  const [values, setValues] = React.useState<FormFieldTypes>({ email: '', password: '' });
  const [remember, setRemember] = React.useState(true);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { email, password } = values;
    console.log("Sending this: ", email);
    
    navigate("/main");
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Card sx={{ width: 450, padding: 4 }}>
        <Typography variant="h4" mb={3} textAlign="center">
          Log In
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            name="email"
            value={values.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={values.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                color="primary"
              />
            }
            label="Remember me"
          />
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            Log In
          </Button>
          <Typography mt={2} textAlign="center">
            Or <a href="/register">register now!</a>
          </Typography>
        </form>
      </Card>
    </Box>
  );
}

export default Login;