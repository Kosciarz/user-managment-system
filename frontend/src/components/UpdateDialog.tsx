import "./UpdateDialog.css";
import type {User} from "./UserList.tsx";

export type UpdateDialogProps = {
    dialogRef: React.RefObject<HTMLDialogElement | null>;
    userId: number;
    onSubmit: (data: User) => void
    onClose: () => void;
}

const UpdateDialog = ({dialogRef, userId, onSubmit, onClose}: UpdateDialogProps) => {
    const handleSubmit =  (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        onSubmit({id: userId, name, email} as User);
        onClose();
    };

    const handleOnClose = () => {
        onClose();
    }

    return (
        <dialog className="dialog" ref={dialogRef}>
            <form method="dialog" className="dialog__form" onSubmit={handleSubmit}>
                <label className="form__label" htmlFor="name">Name:</label>
                <input className="form__input" type="text" id="name" name="name"/>
                <label className="form__label" htmlFor="email">Email:</label>
                <input className="form__input" type="email" id="email" name="email"/>
                <div className="form__button__group">
                    <button className="button button--cancel" type="reset" onClick={handleOnClose}>Cancel</button>
                    <button className="button button--submit" type="submit">Update</button>
                </div>
            </form>
        </dialog>
    );
}

export default UpdateDialog;
