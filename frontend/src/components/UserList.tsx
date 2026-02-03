import {useState, useEffect, useRef} from "react";
import "./UserList.css";
import UpdateDialog from "./UpdateDialog.tsx";

export type User = {
    id: number;
    name: string;
    email: string;
};

export type UserData = {
    name: string;
    email: string;
};

const UserList = () => {
    const URL = "http://localhost:8080/api/users";

    const [isLoaded, setIsLoaded] = useState(false);
    const [users, setUsers] = useState<User[]>([]);
    const [userData, setUserData] = useState<UserData>({name: "", email: ""});

    const dialogRef = useRef<HTMLDialogElement>(null);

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

                const data: User[] = await response.json();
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

    const addUser = async (e: React.SubmitEvent) => {
        e.preventDefault();

        try {
            const response = await fetch(URL, {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({
                    name: userData.name.trim(),
                    email: userData.email.trim(),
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

            setUsers((u: User[]) => u.filter((user) => user.id !== id));
        } catch (e) {
            console.error("Error", e);
        }
    };

    const updateUser = async (data: User) => {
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
            <form className="form" onSubmit={addUser}>
                <input
                    className="form__input form__input--name"
                    type="text"
                    name="name"
                    placeholder="Podaj imie..."
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                />
                <input
                    className="form__input form__input--email"
                    type="email"
                    name="email"
                    placeholder="Podaj email..."
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                />
                <button type="submit" className="form__button">
                    Dodaj
                </button>
            </form>
            <ul className="user__list">
                {isLoaded &&
                    users.map((user: User) => {
                        return (
                            <li className="user__list__item" key={user.id}>
                                <ul className="item__data">
                                    <li className="item__data__name">{user.name}</li>
                                    <li className="item__data__email">{user.email}</li>
                                </ul>
                                <div className="item__button__group">
                                    <button
                                        className="group__button group__button--delete"
                                        onClick={() => deleteUser(user.id)}
                                    >
                                        Delete
                                    </button>
                                    <button
                                        className="group__button group__button--update"
                                        onClick={() => dialogRef.current?.showModal()}
                                    >
                                        Update
                                    </button>
                                </div>
                                <UpdateDialog
                                    dialogRef={dialogRef}
                                    userId={user.id}
                                    onSubmit={(data) => {
                                        updateUser(data);
                                        dialogRef.current?.close();
                                    }}
                                    onClose={() => dialogRef.current?.close()}
                                />
                            </li>
                        )
                    })}
            </ul>
        </div>
    );
};

export default UserList;
