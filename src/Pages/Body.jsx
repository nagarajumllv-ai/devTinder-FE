import { Outlet, useNavigate } from "react-router";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { API_BASEURL } from "../utils/constants";
import { addUser } from "../store/userSlice";

export default function Body() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector(store => store.user);

    const fetchUser = async () => {
        try {
            const { data } = await axios.get(API_BASEURL + '/profile');
            dispatch(addUser(data));
            navigate("/")
        } catch (e) {
            const path = window.location.path;
            if (!path.includes("login") || !path.includes("signup")) {
                navigate("/login")
            }
        }
    }
    useEffect(() => {
        if (!user) {
            fetchUser();
        }
    }, []);

    return (<>
        <NavBar />
        <Outlet />
        <Footer />
    </>

    )
}