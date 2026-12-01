import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");

  const { user } = useContext(AuthContext);

  const toggleStatus = (task) => {
    const newStatus = task.status === "Pending" ? "Completed" : "Pending";

    axios
      .patch(
        `http://https://taskmanagement-661z.onrender.com//tasks/${task.id}`,
        {
          status: newStatus,
        },
      )
      .then((res) => {
        const updatedTasks = tasks.map((item) =>
          item.id === task.id ? res.data : item,
        );

        setTasks(updatedTasks);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }
    //! get the data from the backend
    axios

      .get("http://https://taskmanagement-661z.onrender.com//tasks")
      .then((res) => {
        // console.log("Logged-in user:", user);
        // console.log("Logged-in user ID:", user.id);
        // console.log("All tasks:", res.data);

        console.log(res.data);
        const userTasks = res.data.filter((task) => task.userId === user.id);
        //  console.log("Filtered tasks:", userTasks);

        setTasks(userTasks);
      })

      .catch((err) => {
        console.log(err);
      });
  }, [user]);

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = filter === "All" || task.status === filter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  // Add or update task
  function addTask(e) {
    e.preventDefault();
    //    console.log("1. Add task function called");
    // console.log("2. Current user:", user);

    if (!user) return;

    if (title.trim() === "") {
      alert("Please enter a task title");
      return;
    }

    if (editId !== null) {
      const updatedTask = {
        title: title.trim(),
        description: description.trim(),
        priority: priority,
      };

      axios
        .patch(
          `http://https://taskmanagement-661z.onrender.com//tasks/${editId}`,
          updatedTask,
        )
        .then((res) => {
          const updatedTasks = tasks.map((task) =>
            task.id === editId ? res.data : task,
          );

          setTasks(updatedTasks);
          setTitle("");
          setDescription("");
          setEditId(null);
          setShowForm(false);
          setPriority("Medium");
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      const newTask = {
        userId: user.id,
        title: title.trim(),
        description: description.trim(),
        status: "Pending",
        priority: priority,
      };

      //! post method send data to the server
      axios
        .post("http://https://taskmanagement-661z.onrender.com//tasks", newTask)
        .then((res) => {
          console.log("3. Task saved:", res.data);
          console.log("4. User after saving:", user);
          setTasks([...tasks, res.data]);
          setTitle("");
          setDescription("");
          setEditId(null);
          setShowForm(false);
          setPriority("Medium");
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }

  //! Delete task
  function deleteTask(id) {
    axios
      .delete(`http://https://taskmanagement-661z.onrender.com//tasks/${id}`)
      .then(() => {
        const updatedTasks = tasks.filter((task) => task.id !== id);
        setTasks(updatedTasks);

        if (editId === id) {
          setEditId(null);
          setTitle("");
          setDescription("");
          setShowForm(false);
          setPriority("Medium");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }

  // Load task details into the form
  function editTask(task) {
    setEditId(task.id);
    setTitle(task.title);
    setDescription(task.description);
    setShowForm(true);
    setPriority(task.priority || "Medium");
  }

  // Open a blank form for a new task
  function openAddForm() {
    setEditId(null);
    setTitle("");
    setDescription("");
    setShowForm(!showForm);
    setPriority("Medium");
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Welcome Section */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          Welcome back, User 👋
        </h1>

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3 mb-5"
        />

        <p className="text-sm sm:text-base text-gray-600 mb-8">
          Stay organised, stay productive. Manage your tasks in one place.
        </p>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl shadow text-center">
            <p className="text-sm text-gray-500">Total Tasks</p>
            <p className="text-3xl font-bold text-gray-800">{tasks.length}</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-3xl font-bold text-green-600">
              {completedTasks}
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow text-center">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">{pendingTasks}</p>
          </div>
        </div>

        {/* Tasks Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <h2 className="text-xl font-semibold text-gray-800">My Tasks</h2>

          <button
            onClick={openAddForm}
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            + Add New Task
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <form
            className="bg-white p-5 rounded-xl shadow mb-5"
            onSubmit={addTask}
          >
            <h3 className="text-lg font-semibold mb-4">
              {editId !== null ? "Edit Task" : "Add New Task"}
            </h3>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <textarea
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg p-3 mb-3"
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full border rounded-lg p-3 mb-3"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {editId !== null ? "Save Changes" : "Save Task"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditId(null);
                  setTitle("");
                  setDescription("");
                  setPriority("Medium");
                }}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-5">
          <button
            onClick={() => setFilter("All")}
            className={`px-4 py-2 rounded-lg ${
              filter === "All"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 shadow"
            }`}
          >
            All Tasks
          </button>

          <button
            onClick={() => setFilter("Pending")}
            className={`px-4 py-2 rounded-lg ${
              filter === "Pending"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 shadow"
            }`}
          >
            Pending
          </button>

          <button
            onClick={() => setFilter("Completed")}
            className={`px-4 py-2 rounded-lg ${
              filter === "Completed"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 shadow"
            }`}
          >
            Completed
          </button>
        </div>

        {/* Task List */}
        <ul className="flex flex-col gap-4">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <li
                key={task.id}
                className="bg-white p-4 rounded-xl shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-gray-800">{task.title}</p>

                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        task.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {task.status}
                    </span>

                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        task.priority === "High"
                          ? "bg-red-100 text-red-700"
                          : task.priority === "Medium"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {task.priority} Priority
                    </span>
                  </div>

                  <p className="text-sm text-gray-500">{task.description}</p>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => toggleStatus(task)}>
                    {task.status === "Completed"
                      ? "Mark Pending"
                      : "Mark Completed"}
                  </button>

                  <button
                    onClick={() => editTask(task)}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          ) : (
            <li className="list-none text-center text-gray-500 py-8 bg-white rounded-xl shadow">
              No tasks found.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
