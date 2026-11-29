import { useState } from "react";
import AddTodoButton from "../DashboardComps/TodaySection/AddTodoButton";
import InputField from "../SignInComps/InputField";
import SubmitButton from "../SignInComps/SubmitButton";
import DisplayTodo from "./DisplayTodo";



//TODO: We almost want a todo card here where we can add a bunch of todos, and then read them all into a form
function AddDailiesCard() {

	const [todos, setTodos] = useState([]);


	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault()

		const formData = new FormData(event.currentTarget);
		const formValues = Object.fromEntries(formData.entries());
		formValues["todos"] = todos;

		//TODO: Push these to our create dailies endpoint
		console.log(formValues);
	}

	function addTodo(text: string, type: string) {

		const clientID = crypto.randomUUID()
		const updatedTodos = [...todos, { id: clientID, name: text, is_completed: false, is_daily: true }]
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

				<InputField placeholder="Enter ammount of days to create daily for" type="number" name="num_days" />

				<SubmitButton text="Create Dailes" />
			</form>

		</div>
	)
}

export default AddDailiesCard
