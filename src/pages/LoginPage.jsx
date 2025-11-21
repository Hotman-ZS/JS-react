import { useState } from "react";
import { Card, Button, Form} from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router";

const LoginPage = () => {
     const [email, setEmail] = useState("");
     const [password, setPassword] = useState("");
     const [error, setError] = useState("");
     const navigate = useNavigate();

    const handleLogin = async(e) => {
        e.preventDefault();
        setError("");
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/login', {
                email, 
                password,
            });

            if (response.status === 200) {
                localStorage.setItem("token", response.data.token);
                navigate("/user");
            } 
        } catch (error) {
            console.log(error,error);
            alert("Login Error");
        }
    };
    return (
        <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
            <Card style={{width: "24rem" , padding: "2rem", height: "28rem", marginTop: "-1rem"}} >
                <h3 className="text-center mb-5">Login Form 🚀</h3>
                
                <Form onSubmit={handleLogin}> 
                    <Form.Group className="mb-1 p-2">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Masukkan email" required onChange={(e) => setEmail(e.target.value)} />
                    </Form.Group>
                    <Form.Group className="mb-3 p-2">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Masukkan password" required onChange={(e)=> setPassword(e.target.value)} />
                    </Form.Group>
                        <Button variant="dark" type="submit" className="w-100" style={{marginTop: "28px", }}>
                            Login
                        </Button>
                </Form>
            </Card>
        </div>
    )

};

export default LoginPage;