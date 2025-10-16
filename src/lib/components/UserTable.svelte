<script>
	import { users } from '$lib/stores/users.js';

	export let onEdit = () => {};
	export let onDelete = () => {};
</script>

<table class="w-full border-collapse border">
	<thead>
		<tr class="bg-gray-100">
			<th class="border p-2 text-left">Name</th>
			<th class="border p-2 text-left">Email</th>
			<th class="border p-2 text-left">Role</th>
			<th class="border p-2 text-left">Actions</th>
		</tr>
	</thead>
	<tbody>
		{#each $users as user (user.email)}
			<tr>
				<td class="border p-2">{user.name}</td>
				<td class="border p-2">{user.email}</td>
				<td class="border p-2">{user.role}</td>
				<td class="border p-2">
					<button class="text-blue-600 mr-2" onclick={() => onEdit(user)}>Edit</button>
					<button class="text-red-600" onclick={() => onDelete(user)}>Delete</button>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
