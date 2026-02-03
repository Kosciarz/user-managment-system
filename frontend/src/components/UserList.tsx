import {useState, useEffect} from "react";
import "./UserList.css";
import User from "./User";
import AddUserForm from "./AddUserForm.tsx";

export type UserData = {
    id: number;
    name: string;
    email: string;
};

const URL = "http://localhost:8080/api/users";

const UserList = () => {
    const [users, setUsers] = useState<UserData[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);


    useEffect(() => {
        const controller = new AbortController();

        (async () => {
            try {
                const response = await fetch(URL, {
                    signal: controller.signal,
                });
                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`);
                }

                const data: UserData[] = await response.json();
                setUsers(data);
            } catch (e) {
                console.error("Error:", e);
            } finally {
                setIsLoaded(true);
            }
        })();

        return () => {
            controller.abort();
        };
    }, []);

    const addUser = async (name: string, email: string) => {
        try {
            const response = await fetch(URL, {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                }),
            });
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            const saved = await response.json();
            setUsers((u) => [...u, saved]);
        } catch (e) {
            console.error("Error:", e);
        }
    };

    const deleteUser = async (id: number) => {
        try {
            const response = await fetch(`${URL}/${id}`, {method: "DELETE"});
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            setUsers((u: UserData[]) => u.filter((user) => user.id !== id));
        } catch (e) {
            console.error("Error", e);
        }
    };

    const updateUser = async (data: UserData) => {
        try {
            const response = await fetch(`${URL}/${data.id}`, {
                method: "PATCH",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({
                    name: data.name,
                    email: data.email,
                }),
            });
            if (!response.ok) {
                throw new Error(`Request failed: ${response.status}`);
            }

            const updatedUser = await response.json();
            setUsers((u) => u.map((user) => (user.id === data.id ? updatedUser : user)));
        } catch (e) {
            console.log("Error:", e);
        }
    }

    return (
        <div className="main">
            <AddUserForm
                onSubmit={(name: string, email: string) => addUser(name, email)}
            />
            <ul className="user__list">
                {isLoaded &&
                    users.map((user: UserData) => (
                        <User
                            key={user.id}
                            user={user}
                            onUpdate={(updateData) => updateUser(updateData)}
                            onDelete={() => deleteUser(user.id)}
                        />
                    ))}
            </ul>
        </div>
    );
};

export default UserList;
