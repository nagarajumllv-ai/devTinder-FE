import { useDispatch, useSelector } from "react-redux";
import { API_BASEURL } from "../utils/constants";
import { addRequests, removeRequest } from "../store/requestsSlice";
import { useEffect } from "react";
import axios from "axios";

export default function Requests() {
    const requests = useSelector(store => store.requests);
    const dispatch = useDispatch();
    const fetchRequests = async () => {
        if (requests) return;
        try {

            const { data } = await axios.get(API_BASEURL + "/user/requests");
            const formatedData = data.requests.map(r => ({ ...r.fromUserDetails, reqId: r._id }))
            dispatch(addRequests(formatedData));
        } catch (e) {

            //todo;
        }
    }

    useEffect(()=>{
    fetchRequests();
    },[])

    const review = async(id,status)=>{
        try{
            await axios.post(API_BASEURL + `/request/review/${status}/${id}`,{});
            dispatch(removeRequest(id));
        }catch(e){
            //todo
        }
    }

    if (!requests) return;
    if (requests.length === 0) return <div>no requests found!</div>;
    return (
        <>
            <div className="my-4 text-center">
                <h1>requests</h1>
                <div className="flex justify-center gap-2 w-full">
                    {requests.map(({ firstName, lastName, age, about, photo, _id,reqId }) => {
                        return (
                            <div key={_id} className="flex items-center gap-5 w-1/2 bg-red-200">
                                <img src={photo} className="m-2 w-10 h-10 rounded-3xl" />

                                <div className="text-left">
                                    <h4>{firstName + " " + lastName}</h4>
                                    <p>{age}</p>
                                    <p>{about}</p>
                                    <div className="flex gap-2">
                                        <button className="btn btn-secondary" onClick={() => review(reqId,'accept')}>Accept</button>
                                        <button className="btn" onClick={() => review(reqId,'reject')}>Reject</button>
                                    </div>
                                </div>

                            </div>
                        )
                    })}
                </div>
            </div>
        </>

    )
}