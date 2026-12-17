import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { API_BASEURL } from "../utils/constants";
import { addConnections } from "../store/connectionSlice";
import { useEffect } from "react";

export default function Connections() {
    const connections = useSelector(store => store.connections);
    const dispatch = useDispatch();
    const fetchConnections = async () => {
        if (connections) return;
        try {
            const { data } = await axios.get(API_BASEURL + "/user/connections");
            console.log(data)
            dispatch(addConnections(data.connections));
        } catch (e) {
            //todo
        }
    }
    useEffect(() => {
        fetchConnections()
    }, []);

    if (!connections) return;
    if (connections.length === 0) return <div>no connections found!</div>;
    return (
        <>
            <div className="my-4 text-center">
                <h1>Connections</h1>
                <div className="flex flex-col items-center gap-2 w-full">
                    {connections.map(({ firstName, lastName, age, about, photo, _id }) => {
                        return (
                            <div key={_id} className="flex items-center gap-5 w-1/2 bg-red-200">
                                <img src={photo} className="m-2 w-10 h-10 rounded-3xl"/>
                                
                                <div className="text-left">
                                    <h4>{firstName + " " + lastName}</h4>
                                    <p>{age}</p>
                                    <p>{about}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>

    )
}