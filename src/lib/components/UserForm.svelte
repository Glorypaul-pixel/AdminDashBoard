<script>
	import { users } from '$lib/stores/users.js';

	let user = $state({ name: '', email: '', role: '' });
	let isEdit = $state(false);
	export { user, isEdit, onClose };

	let onClose = () => {};

	function handleSubmit() {
		users.update((list) => {
			if (isEdit) {
				return list.map((u) => (u.email === user.email ? user : u));
			} else {
				return [...list, user];
			}
		});
		onClose();
	}
</script>

<div class="p-4 bg-white border rounded-md shadow max-w-md">
	<h2 class="text-lg font-semibold mb-2">{isEdit ? 'Edit User' : 'Add User'}</h2>

	<div class="flex flex-col gap-2">
		<input placeholder="Name" value={user.name} oninput={(e) => (user.name = e.target.value)} />
		<input placeholder="Email" value={user.email} oninput={(e) => (user.email = e.target.value)} />
		<input placeholder="Role" value={user.role} oninput={(e) => (user.role = e.target.value)} />

		<button
			class="bg-blue-500 text-white rounded px-4 py-2 mt-2"
			onclick={handleSubmit}>
			{isEdit ? 'Update' : 'Add'}
		</button>
	</div>
</div>
