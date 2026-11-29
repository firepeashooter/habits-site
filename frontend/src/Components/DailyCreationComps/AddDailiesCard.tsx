import AddTodoButton from "../DashboardComps/TodaySection/AddTodoButton";
import InputField from "../SignInComps/InputField";
import SubmitButton from "../SignInComps/SubmitButton";


function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
	event.preventDefault()

	const formData = new FormData(event.currentTarget);
	const formValues = Object.fromEntries(formData.entries());

	console.log(formValues);
}

//TODO: We almost want a todo card here where we can add a bunch of todos, and then read them all into a form
function AddDailiesCard() {
	return (

		<div className="flex flex-col bg-slate-700 rounded w-11/12 p-5 border border-slate-600 shadow gap-5 md:max-w-1/3">
			<h1 className="font-bold text-xl">Create Dailies (Add Up to 5)</h1>
			<form onSubmit={handleSubmit} className="flex flex-col gap-5">


				<InputField placeholder="Enter ammount of days to create daily for" type="number" name="num_days" />

				<SubmitButton text="Create Dailes" />
			</form>

		</div>
	)
}

export default AddDailiesCard
