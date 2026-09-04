import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");

    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    const fetchTasks = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5001/api/tasks",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTasks(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchTasks();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (title.trim() === "") {
            return;
        }

        try {
            if (editId !== null) {
                await axios.put(
                    `http://localhost:5001/api/tasks/${editId}`,
                    {
                        title,
                        description
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            } else {
                await axios.post(
                    "http://localhost:5001/api/tasks",
                    {
                        title,
                        description
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            }

            await fetchTasks();

            setTitle("");
            setDescription("");
            setEditId(null);
            setShowForm(false);

        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(
                `http://localhost:5001/api/tasks/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchTasks();

        } catch (error) {
            console.log(error);
        }
    };

    const handleStatusChange = async (task) => {
        try {
            const newStatus =
                task.status === "pending"
                    ? "completed"
                    : "pending";

            await axios.put(
                `http://localhost:5001/api/tasks/${task._id}`,
                {
                    status: newStatus
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await fetchTasks();

        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = (task) => {
        setTitle(task.title);
        setDescription(task.description);
        setEditId(task._id);
        setShowForm(true);
    };

    const handleCancel = () => {
        setTitle("");
        setDescription("");
        setEditId(null);
        setShowForm(false);
    };

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const filteredTasks = tasks.filter((task) => {
        if (filter === "completed") {
            return task.status === "completed";
        }

        if (filter === "pending") {
            return task.status === "pending";
        }

        return true;
    });

    return (
        <div className="dashboard-page">

            <header className="dashboard-header">

                <h2>TaskFlow</h2>

                <div className="dashboard-nav">
                    <span>Welcome</span>

                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>

            </header>

            <main className="dashboard-main">

                <section className="dashboard-title">
                    <h1>My Dashboard</h1>
                    <p>Manage your tasks and stay organized.</p>
                </section>

                <section className="task-stats">

                    <div className="stat-card">
                        <h3>Total Tasks</h3>
                        <p>{totalTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Pending</h3>
                        <p>{pendingTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Completed</h3>
                        <p>{completedTasks}</p>
                    </div>

                </section>

                <section className="task-heading">

                    <h2>My Tasks</h2>

                    <button
                        onClick={() => {
                            setShowForm(true);
                            setEditId(null);
                            setTitle("");
                            setDescription("");
                        }}
                    >
                        + Add New Task
                    </button>

                </section>

                {showForm && (
                    <section className="task-form-card">

                        <h2>
                            {editId !== null
                                ? "Edit Task"
                                : "Add New Task"}
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="form-group">
                                <label>Title</label>

                                <input
                                    type="text"
                                    placeholder="Enter task title"
                                    value={title}
                                    onChange={(e) =>
                                        setTitle(e.target.value)
                                    }
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>

                                <textarea
                                    placeholder="Enter task description"
                                    value={description}
                                    onChange={(e) =>
                                        setDescription(e.target.value)
                                    }
                                ></textarea>
                            </div>

                            <div className="form-buttons">

                                <button type="submit">
                                    {editId !== null
                                        ? "Update Task"
                                        : "Add Task"}
                                </button>

                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </section>
                )}

                <section className="task-filter">

                    <label>Filter Tasks:</label>

                    <select
                        value={filter}
                        onChange={(e) =>
                            setFilter(e.target.value)
                        }
                    >
                        <option value="all">All</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                    </select>

                </section>

                <section className="task-list">

                    {filteredTasks.length === 0 ? (
                        <div className="no-tasks">
                            <p>No tasks found.</p>
                        </div>
                    ) : (
                        filteredTasks.map((task) => (
                            <div
                                className="task-card"
                                key={task._id}
                            >

                                <div className="task-content">

                                    <h3>{task.title}</h3>

                                    <p>{task.description}</p>

                                    <span
                                        className={
                                            task.status === "completed"
                                                ? "status completed"
                                                : "status pending"
                                        }
                                    >
                                        {task.status}
                                    </span>

                                </div>

                                <div className="task-actions">

                                    <button
                                        className="complete-button"
                                        onClick={() =>
                                            handleStatusChange(task)
                                        }
                                    >
                                        {task.status === "completed"
                                            ? "Mark Pending"
                                            : "Mark Complete"}
                                    </button>

                                    <button
                                        className="edit-button"
                                        onClick={() =>
                                            handleEdit(task)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() =>
                                            handleDelete(task._id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>
                        ))
                    )}

                </section>

            </main>

        </div>
    );
}

export default Dashboard;