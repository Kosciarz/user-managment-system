import UpdateDialog from "./UpdateDialog.tsx";
import "./User.css"
import type {User} from "./UserList.tsx";

export type UserProps = {
    user: User;
    dialogRef: React.RefObject<HTMLDialogElement | null>;
    onUpdate: (name: string, email: string) => Promise<void>;
    onDelete: () => void;
};

export const User = ({user, dialogRef, onUpdate, onDelete}: UserProps) => {
    return (
        <li className="user__list__item">
            <ul className="item__data">
                <li className="item__data__name">{user.name}</li>
                <li className="item__data__email">{user.email}</li>
            </ul>
            <div className="item__button__group">
                <button
                    className="group__button group__button--delete"
                    onClick={onDelete}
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
                    onUpdate(data.name, data.email);
                    dialogRef.current?.close();
                }}
                onClose={() => dialogRef.current?.close()}
            />
        </li>
    )
}


