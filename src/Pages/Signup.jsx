import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router";
import { API_BASEURL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../store/userSlice";


export default function Signup() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector(store => store.user);

    useEffect(() => {
        let timer;
        if (user) {
            timer = setTimeout(() => {
                navigate("/");
            }, 500)
        }
        return () => clearTimeout(timer);
    }, [user])



    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;

        if (form.checkValidity()) {
            setError("");
            console.log("here");
            const payload = {
                firstName,
                lastName,
                email,
                password
            }
            try {

                const { data } = await axios.post(API_BASEURL + "/auth/signup", payload);
                console.log(data);
                dispatch(addUser(data.user));
                navigate("/profile");
            } catch (e) {
                const message = e?.response?.data?.message || "try again!";
                setError(message);
            }

        }

    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center my-2">
            <fieldset className="fieldset">
                <label className="label" htmlFor="firstName">firstName</label>
                <input required type="text" id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input" placeholder="" />
            </fieldset>
            <fieldset className="fieldset">
                <label className="label" htmlFor="lastName">lastName</label>
                <input type="text" id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className="input" placeholder="" />
            </fieldset>
            <fieldset className="fieldset">
                <label className="label" htmlFor="email">Email</label>
                <input required type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="test@gmail.com" />
            </fieldset>
            <fieldset className="fieldset">
                <label className="label" htmlFor="password">password</label>
                <input required type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="" />
            </fieldset>
            {error && <p className="text-red-700 mx-1">{error}</p>}
            <button type="submit" className="btn btn-primary ml-30 mt-2">Submit</button>
            <p>have already account ? <Link to="/login">Login</Link></p>
        </form>
    )
}