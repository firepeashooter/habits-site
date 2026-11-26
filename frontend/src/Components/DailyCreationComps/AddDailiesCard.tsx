import SubmitButton from "../SignInComps/SubmitButton";


function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
	event.preventDefault()
	console.log("Form Submitted");

}

//TODO: We almost want a todo card here where we can add a bunch of todos, and then read them all into a form
function AddDailiesCard() {
	return (

		<div className="flex flex-col bg-slate-700 rounded w-11/12 p-5 border border-slate-600 shadow gap-5 md:max-w-1/3">
			<h1 className="font-bold text-xl">Create Dailies</h1>
			<form onSubmit={handleSubmit} className="flex flex-col gap-5">

				<SubmitButton text="Create Dailes" />
			</form>

		</div>
	)
}

export default AddDailiesCard
