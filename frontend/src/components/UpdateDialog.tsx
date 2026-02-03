import "./UpdateDialog.css";
import type {UserData} from "./UserList.tsx";
import {useState} from "react";

export type UpdateDialogProps = {
    dialogRef: React.RefObject<HTMLDialogElement | null>;
    userId: number;
    onSubmit: (data: UserData) => void
    onClose: () => void;
}

const UpdateDialog = ({dialogRef, userId, onSubmit, onClose}: UpdateDialogProps) => {
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");

    const resetForm = () => {
        setUserName("");
        setUserEmail("");
    }

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (userName.trim() && userEmail.trim()) {
            onSubmit({id: userId, name: userName, email: userEmail});
            resetForm();
            onClose();
        }
    };

    return (
        <dialog className="dialog" ref={dialogRef}>
            <form method="dialog" className="dialog__form" onSubmit={handleSubmit}>
                <div className="form__input__group">
                    <label className="form__label" htmlFor="name">Imie:</label>
                    <input
                        className="form__input"
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Podaj imie..."
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>
                <div className="form__input__group">
                    <label className="form__label" htmlFor="email">Email:</label>
                    <input
                        className="form__input"
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Podaj email..."
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                    />
                </div>
                <div className="form__button__group">
                    <button className="button button--update" type="submit">Update</button>
                    <button className="button button--cancel" type="reset" onClick={() => onClose()}>Cancel</button>
                </div>
            </form>
        </dialog>
    );
}

export default UpdateDialog;
