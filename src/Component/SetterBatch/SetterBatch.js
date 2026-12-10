import { useState } from "react";

function SetterBatch() {
    const [count, setCount] = useState(0);
    const [user, setUser] = useState({
        name: 'rutuja',
        role: 'user',
        address: {
            street: 'abc',
            city: 'pune'
        }
    })

    const updateCity = () => {
        setUser({ ...user, address: { ...user.address, city: "mumbai" } })
    }

    const handleClick = () => {
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
        // setCount(count => count + 1);
        // setCount(count => count + 1);
        // setCount(count => count + 1);
    };

    return (
        <>
            <h2>{count}</h2>
            <button onClick={handleClick}>Increment</button>

            <h3>User Details</h3>
            <p>Name: {user.name}</p>
            <p>Role: {user.role}</p>
            <p>Street: {user.address.street}</p>
            <p>City: {user.address.city}</p>
            <button onClick={updateCity}>Update City</button>
        </>
    );
}
export default SetterBatch;