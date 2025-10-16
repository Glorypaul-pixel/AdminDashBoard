<script>
	let search = $state('');
	export { search };
</script>

<input
	type="text"
	placeholder="Search by name or email..."
	value={search}
	oninput={(e) => (search = e.target.value)}
	class="border p-2 rounded w-full"
/>
