import { useEffect, useState } from "react";

import api from "../services/api";

function Tasks()
{
    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");

    useEffect(() =>
    {
        fetchTasks();
    }, []);

    const fetchTasks = async () =>
    {
        try
        {
            const response = await api.get("/tasks");

            setTasks(response.data);
        }
        catch(error)
        {
            console.log(error);
        }
    };

    const createTask = async () =>
    {
        try
        {
            await api.post(
                "/tasks",
                {
                    title,
                    description,
                    status: "TODO",
                    dueDate: "2026-05-25",
                    assignedToId: 1,
                    projectId: 1
                }
            );

            setTitle("");

            setDescription("");

            fetchTasks();
        }
        catch(error)
        {
            console.log(error);
        }
    };

    const updateStatus = async (id) =>
    {
        try
        {
            await api.put(
                `/tasks/${id}/status?status=DONE`
            );

            fetchTasks();
        }
        catch(error)
        {
            console.log(error);
        }
    };

    return (
        <div className="tasks-container">

            <h1>Tasks</h1>

            <div className="task-form">

                <input
                    type="text"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />

                <input
                    type="text"
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />

                <button
                    className="main-button"
                    onClick={createTask}
                >
                    Create Task
                </button>

            </div>

            <div className="tasks-grid">

                {
                    tasks.map((task) => (

                        <div
                            key={task.id}
                            className="task-card"
                        >
                            <h2>{task.title}</h2>

                            <p>{task.description}</p>

                            <p>
                                <strong>Status:</strong>

                                {
                                    task.status === "DONE"
                                        ? " Completed"
                                        : " Pending"
                                }
                            </p>

                            <p>
                                <strong>Assigned To:</strong>

                                {" "}

                                {task.assignedTo.name}
                            </p>

                            <p>
                                <strong>Due Date:</strong>

                                {" "}

                                {task.dueDate}
                            </p>

                            {
                                task.status !== "DONE" &&

                                <button
                                    className="complete-button"
                                    onClick={() =>
                                        updateStatus(task.id)
                                    }
                                >
                                    Mark Completed
                                </button>
                            }

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default Tasks;