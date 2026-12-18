import { useState } from "react"
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../store/userSlice";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import { API_BASEURL } from "../utils/constants";


export default function Login() {
    const [email, setEmail] = useState("modi@gmail.com");
    const [password, setPassword] = useState("modi@123");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [error, setError] = useState("");
     const user = useSelector(store=>store.user);

    if(user){
        navigate("/");
        return;
    }

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const res = await axios.post(API_BASEURL + "/auth/signin", {
                email,
                password
            });
            dispatch(addUser(res?.data?.data));
            navigate("/")

        } catch (e) {
            setError(e?.response?.data);
            console.log(e);
        }

    }
    return (
        <div className="flex justify-center mt-4">

            <div className="card card-border bg-base-300 w-96">
                <div className="card-body">
                    <h2 className="card-title justify-center">Login</h2>
                    <form>
                        <fieldset className="fieldset">
                            <label className="label" htmlFor="email">Email</label>
                            <input type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="test@gmail.com" />
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label" htmlFor="password">Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} id="name" className="input" />
                        </fieldset>

                        {/* <div> */}
                            <p className="text-red-800">{error}</p>
                            <button type="submit" onClick={handleSubmit} className="btn btn-primary ml-30 mt-2">Submit</button>
                            <p>don't have account ? <Link to="/signup">Signup</Link></p>

                        {/* </div> */}

                    </form>
                </div>
            </div>

        </div>

    )
}