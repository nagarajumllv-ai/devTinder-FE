import axios from "axios";
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { API_BASEURL } from "../utils/constants";
import { addFeed, removeUser } from "../store/feedSlice";
import UserCard from "../components/UserCard";

export default function Feed() {
    const users = useSelector(store => store.feed);
    const dispatch = useDispatch();

    useEffect(() => { getFeed() }, []);

    useEffect(() => {

        console.log("it called",users)

        if (users && users.length === 0) {
            getFeed(true);
        }

    }, [users?.length])



    const getFeed = async (skipFeedCheck) => {
        if (!skipFeedCheck) {
            if (users) return;
        }
        try {
            const { data } = await axios.get(API_BASEURL + "/user/feed");
            dispatch(addFeed(data.users));
        } catch (e) {
            console.log(e);
        }

    }

    const handleAction = async (id, status) => {
        try {
            const { data } = await axios.post(API_BASEURL + `/request/send/${status}/${id}`);
            dispatch(removeUser(id));
        } catch (e) {
            console.log(e);
        }
    }


    return (
        <div className="flex justify-center mt-2 mb-10" >
            {users && users.length && <UserCard user={users[0]} ignore={() => handleAction(users[0]._id, "ignore")} sendRequest={() => handleAction(users[0]._id, "interested")} />}
        </div>
    )
}