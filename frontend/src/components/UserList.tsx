import { useState, useEffect } from "react";
import { MdDelete } from "react-icons/md";
import "./UserList.css";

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

  const [error, setError] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [userData, setUserData] = useState<UserData>({ name: "", email: "" });

  useEffect(() => {
    const controller = new AbortController();

    const loadUsers = async () => {
      try {
        const response = await fetch(URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
      } catch (e) {
        console.error("Error:", e);
      } finally {
        setIsLoaded(true);
      }
    };

    loadUsers();

    return () => {
      controller.abort();
    };
  }, []);

  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
      const response = await fetch(`${URL}/${id}`, { method: "DELETE" });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      setUsers((u) => u.filter((user) => user.id !== id));
    } catch (e) {
      console.error("Error", e);
    }
  };

  return (
    <div className="main">
      <form className="user__add__form" onSubmit={addUser}>
        <input
          className="form__input form__input--name"
          type="text"
          value={userData.name}
          name="name"
          placeholder="Podaj imie..."
          onChange={(e) => setUserData({ ...userData, name: e.target.value })}
        />
        <input
          className="form__input form__input--email"
          type="email"
          name="email"
          value={userData.email}
          placeholder="Podaj email..."
          onChange={(e) => setUserData({ ...userData, email: e.target.value })}
        />
        <button type="submit" className="form__button">
          Dodaj
        </button>
      </form>
      <ul className="user__list">
        {isLoaded &&
          users.map((user, _) => {
            return (
              <li className="user__list__item" key={user.id}>
                <ul className="item__data">
                  <li className="item__data__name">{user.name}</li>
                  <li className="item__data__email">{user.email}</li>
                </ul>
                <MdDelete
                  style={{ color: "red" }}
                  onClick={() => deleteUser(user.id)}
                />
              </li>
            );
          })}
      </ul>
    </div>
  );
};

export default UserList;
