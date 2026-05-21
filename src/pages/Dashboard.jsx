import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Dashboard()
{
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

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

    const completedTasks =
        tasks.filter(
            (task) => task.status === "COMPLETED"
        ).length;

    const pendingTasks =
        tasks.filter(
            (task) => task.status !== "COMPLETED"
        ).length;

    const overdueTasks =
        tasks.filter(task =>
            task.status !== "COMPLETED" &&
            new Date(task.dueDate) < new Date()
        ).length;

    return (
        <div className="dashboard-container">

            <h1>Dashboard</h1>

            <div className="dashboard-cards">

                <div className="card">
                    <h2>{tasks.length}</h2>
                    <p>Total Tasks</p>
                </div>

                <div className="card">
                    <h2>{completedTasks}</h2>
                    <p>Completed</p>
                </div>

                <div className="card">
                    <h2>{pendingTasks}</h2>
                    <p>Pending</p>
                </div>

                <div className="card">
                    <h2>{overdueTasks}</h2>
                    <p>Overdue</p>
                </div>

            </div>

            <button
                className="main-button"
                onClick={() => navigate("/tasks")}
            >
                Manage Tasks
            </button>

        </div>
    );
}

export default Dashboard;