
interface DisplayTodoProps {
	name: string;
}

function DisplayTodo({ name }: DisplayTodoProps) {

	return (


		<label className="flex justify-between items-center border border-slate-400 bg-slate-700 rounded-lg p-3 w-full">
			<h3 className="text-lg">{name}</h3>

		</label>




	)
}

export default DisplayTodo
