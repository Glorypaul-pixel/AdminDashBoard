<script>
	import { users } from '$lib/stores/users.js';
import SearchBar from '$lib/components/SearchBar.svelte';
import UserForm from '$lib/components/UserForm.svelte';
import UserTable from '$lib/components/UserTable.svelte';

	let search = $state('');
	let showForm = $state(false);
	let editingUser = $state(null);

	const filteredUsers = $derived(
		$users.filter(
			(u) =>
				u.name.toLowerCase().includes(search.toLowerCase()) ||
				u.email.toLowerCase().includes(search.toLowerCase())
		)
	);

	function handleAdd() {
		editingUser = null;
		showForm = true;
	}

	function handleEdit(user) {
		editingUser = { ...user };
		showForm = true;
	}

	function handleDelete(user) {
		users.update((arr) => arr.filter((u) => u.email !== user.email));
	}
</script>

<div class="dashboard">
	<h1>User Management Dashboard</h1>

	<div class="controls">
		<SearchBar bind:search />
		<button class="add" onclick={handleAdd}>Add User</button>
	</div>

	{#if showForm}
		<div class="my-4">
			<UserForm
				user={editingUser ?? { name: '', email: '', role: '' }}
				isEdit={!!editingUser}
				onClose={() => (showForm = false)}
			/>
		</div>
	{/if}

	<UserTable onEdit={handleEdit} onDelete={handleDelete} />
</div>


<style>
.dashboard {
  max-width: 960px;
  margin: 2rem auto;
  background: #194ec0ff;
  color: white;
  border-radius: var(--radius);
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.dark .dashboard {
  background: #1f2937;
  box-shadow: 0 2px 10px rgba(255, 255, 255, 0.05);
}

h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: var(--color-primary);
}

.controls {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1rem;
}

button.add {
  background: var(--color-secondary);
  color: white;
  padding: 0.5rem 1rem;
}

button.delete {
  background: var(--color-danger);
  color: white;
  padding: 0.25rem 0.75rem;
}

button.edit {
  background: var(--color-primary);
  color: white;
  padding: 0.25rem 0.75rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  text-align: left;
  padding: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

tr:hover {
  background-color: rgba(37, 99, 235, 0.05);
  transition: background var(--transition);
}
</style>
