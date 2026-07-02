import "./Messages.css";

import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

import AdminLayout from "../../layouts/AdminLayout";

import {
    getMessages,
    markAsRead,
    deleteMessage,
} from "../../services/message.service";

function Messages() {

    const [messages, setMessages] = useState([]);
    const [selected, setSelected] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {

        loadMessages();

    }, []);

    const loadMessages = async () => {

        try {

            const data = await getMessages();

            setMessages(data);

        } catch {

            toast.error("Failed to load messages");

        }

    };

    const viewMessage = async (message) => {

        setSelected(message);

        if (!message.read) {

            await markAsRead(message._id);

            loadMessages();

        }

    };

    const remove = async (id) => {

        if (!window.confirm("Delete this message?")) return;

        await deleteMessage(id);

        toast.success("Message Deleted");

        if (selected?._id === id) {

            setSelected(null);

        }

        loadMessages();

    };

    const filtered = messages.filter((m) =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase()) ||
        m.subject.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <AdminLayout>

            <ToastContainer />

            <div className="messages-page">

                <div className="messages-header">

                    <h2>Inbox</h2>

                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="messages-layout">

                    <div className="messages-list">

                        {

                            filtered.map((msg) => (

                                <div
                                    key={msg._id}
                                    className={`message-card ${!msg.read ? "unread" : ""}`}
                                    onClick={() => viewMessage(msg)}
                                >

                                    <div className="message-top">

                                        <h3>{msg.name}</h3>

                                        {

                                            !msg.read &&

                                            <span className="badge">

                                                NEW

                                            </span>

                                        }

                                    </div>

                                    <p>{msg.subject}</p>

                                    <small>{msg.email}</small>

                                    <button
                                        className="delete-btn"
                                        onClick={(e) => {

                                            e.stopPropagation();

                                            remove(msg._id);

                                        }}
                                    >

                                        Delete

                                    </button>

                                </div>

                            ))

                        }

                    </div>

                    <div className="message-view">

                        {

                            selected ? (

                                <>

                                    <h2>{selected.subject}</h2>

                                    <p>

                                        <strong>Name:</strong> {selected.name}

                                    </p>

                                    <p>

                                        <strong>Email:</strong> {selected.email}

                                    </p>

                                    <p>

                                        <strong>Phone:</strong> {selected.phone}

                                    </p>

                                    <hr />

                                    <p>{selected.message}</p>

                                </>

                            ) : (

                                <div className="empty">

                                    Select a message

                                </div>

                            )

                        }

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default Messages;