import React, { useState, useEffect } from "react";

const API = "https://playground.4geeks.com/todo";
const USER = "marcos";

const Home = () => {

	const [tasks, setTasks] = useState([]);
	const [inputValue, setInputValue] = useState("");

	
	const getTasks = async () => {
		const resp = await fetch(`${API}/users/${USER}`);
		if (!resp.ok) return;
		const data = await resp.json();
		setTasks(data.todos);
	};

	useEffect(() => {
		const init = async () => {
			const resp = await fetch(`${API}/users/${USER}`);
			if (resp.status === 404) {
				await fetch(`${API}/users/${USER}`, { method: "POST" });
			}
			getTasks();
		};
		init();
	}, []);

	async function addTask(e) {
		if (e.key === "Enter" && inputValue !== "") {
			await fetch(`${API}/todos/${USER}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ label: inputValue, is_done: false })
			});
			setInputValue("");
			getTasks();
		}
	}

	
	async function deleteTask(id) {
		await fetch(`${API}/todos/${id}`, { method: "DELETE" });
		getTasks();
	}

	
	async function clearAll() {
		await fetch(`${API}/users/${USER}`, { method: "DELETE" });
		await fetch(`${API}/users/${USER}`, { method: "POST" });
		setTasks([]);
	}

	return (
		<div className="container mt-5" style={{ maxWidth: "500px" }}>
			<h1 className="text-center text-secondary">todos</h1>
			<ul className="list-group shadow">
				<li className="list-group-item">
					<input
						type="text"
						className="form-control border-0"
						placeholder="What needs to be done?"
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onKeyDown={addTask}
					/>
				</li>

				{tasks.length === 0 ? (
					<li className="list-group-item text-muted">
						No hay tareas, añadir tareas
					</li>
				) : (
					tasks.map((task) => (
						<li
							key={task.id}
							className="list-group-item d-flex justify-content-between align-items-center"
						>
							{task.label}
							<button
								className="btn btn-sm text-danger"
								onClick={() => deleteTask(task.id)}
							>
								✕
							</button>
						</li>
					))
				)}

				<li className="list-group-item d-flex justify-content-between align-items-center text-muted small">
					<span>
						{tasks.length} item{tasks.length !== 1 && "s"} left
					</span>
					<button className="btn btn-sm btn-outline-danger" onClick={clearAll}>
						Limpiar todas
					</button>
				</li>
			</ul>
		</div>
	);
};

export default Home;