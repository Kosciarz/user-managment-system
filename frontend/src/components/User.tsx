import UpdateDialog from "./UpdateDialog.tsx";
import "./User.css"
import type {UserData} from "./UserList.tsx";
import {useRef} from "react";

export type UserProps = {
    user: UserData;
    onUpdate: (updateData: UserData) => Promise<void>;
    onDelete: () => void;
};

const User = ({user, onUpdate, onDelete}: UserProps) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    return (
        <li className="user">
            <ul className="user__data">
                <li className="user__data__name">{user.name}</li>
                <li className="user__data__email">{user.email}</li>
            </ul>
            <div className="user__button__group">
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
                onSubmit={async (data) => await onUpdate(data)}
                onClose={() => dialogRef.current?.close()}
            />
        </li>
    )
}

export default User;
