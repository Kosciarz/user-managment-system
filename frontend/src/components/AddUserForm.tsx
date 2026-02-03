import "./AddUserForm.css";
import {useState} from "react";

export type AddUserProps = {
    onSubmit: (name: string, email: string) => Promise<void>;
};

const AddUserForm = ({onSubmit}: AddUserProps) => {
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");

    const resetForm = () => {
        setUserName("");
        setUserEmail("");
    }

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (userName.trim() && userEmail.trim()) {
            await onSubmit(userName, userEmail);
            resetForm();
        }
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                className="form__input"
                type="text"
                name="userName"
                placeholder="Podaj imie..."
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
            />
            <input
                className="form__input"
                type="email"
                name="userEmail"
                placeholder="Podaj email..."
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
            />
            <button type="submit" className="form__button">
                Dodaj
            </button>
        </form>
    );
}

export default AddUserForm;
