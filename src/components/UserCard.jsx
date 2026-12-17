export default function UserCard({ user,ignore,sendRequest }) {
    const {photo,firstName, lastName, age,about} = user;
    return (
        <div className="card bg-base-300 w-96 shadow-sm">
            <figure>
                <img
                    src={photo}
                    alt="user photo" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{firstName + " " + lastName}</h2>
                <p>{age}</p>
                <p>{about}</p>
                <div className="card-actions justify-end">
                    <button className="btn btn-primary" onClick={ignore}>Ignore</button>
                    <button className="btn btn-secondary" onClick={sendRequest}>Send Request</button>
                </div>
            </div>
        </div>
    )
}