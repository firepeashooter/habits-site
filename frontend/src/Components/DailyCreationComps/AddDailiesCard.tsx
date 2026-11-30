import { useState } from "react";
import AddTodoButton from "../DashboardComps/TodaySection/AddTodoButton";
import InputField from "../SignInComps/InputField";
import SubmitButton from "../SignInComps/SubmitButton";
import DisplayTodo from "./DisplayTodo";



//TODO: We almost want a todo card here where we can add a bunch of todos, and then read them all into a form
function AddDailiesCard() {

	const [todos, setTodos] = useState([]);

	async function postDailies(formValues: Object) {

		const token = localStorage.getItem("accessToken");

		const headers = {
			"Content-Type": "application/json",
			"Authorization": `Bearer ${token}`
		};

		console.log("Adding Entry to Backend");

		try {

			const response = await fetch(`http://127.0.0.1:8000/api/habits/createDailies/`, {
				method: "POST",
				headers,
				body: JSON.stringify(formValues)
			});

			if (!response.ok) {
				throw new Error("Failed to Save");
				//TODO: and eventually remove it from the frontend list
			}

			const data = await response.json()
			console.log(data)

		} catch (error) {
			console.log(error);
		}

	}



	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault()

		const formData = new FormData(event.currentTarget);
		const formValues = Object.fromEntries(formData.entries());
		formValues["todos"] = todos;

		//TODO: Push these to our create dailies endpoint
		console.log(formValues);

		postDailies(formValues);


	}

	function addTodo(text: string, type: string) {

		const updatedTodos = [...todos, { name: text, is_completed: false, is_daily: true }]
		setTodos(updatedTodos);

	}

	return (

		<div className="flex flex-col bg-slate-700 rounded w-11/12 p-5 border border-slate-600 shadow gap-5 md:max-w-1/3">
			<h1 className="font-bold text-xl">Create Dailies (Add Up to 5)</h1>
			<form onSubmit={handleSubmit} className="flex flex-col gap-5">


				{
					todos.map((todo) =>
						<DisplayTodo
							key={todo.id}
							name={todo.name}
						/>
					)
				}

				{(todos.length < 3) && <AddTodoButton addTodo={addTodo} />}

				<InputField placeholder="Enter ammount of days to create daily for" type="number" name="number_of_days" />

				<SubmitButton text="Create Dailes" />
			</form>

		</div>
	)
}

export default AddDailiesCard
