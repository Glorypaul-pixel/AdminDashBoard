<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';

	let dark = false;
	let sidebarOpen = false;

	onMount(() => {
		const saved = localStorage.getItem('theme');
		if (saved) {
			dark = saved === 'dark';
			document.documentElement.classList.toggle('dark', dark);
		} else {
			const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
			dark = prefersDark;
			document.documentElement.classList.toggle('dark', dark);
		}
	});

	function toggleTheme() {
		dark = !dark;
		document.documentElement.classList.toggle('dark', dark);
		localStorage.setItem('theme', dark ? 'dark' : 'light');
	}

	function toggleSidebar() {
		sidebarOpen = !sidebarOpen;
	}
</script>

<!-- HEADER -->
<header class="header">
	<div class="header-left">
		<button class="hamburger" on:click={toggleSidebar}>
			☰
		</button>
		<div class="logo"> Admin</div>
		
	</div>
	<button class="mode-toggle" on:click={toggleTheme}>
		{#if dark}  Light Mode {:else}  Dark Mode {/if}
	</button>
</header>

<!-- SIDEBAR -->
<aside class="sidebar" class:open={sidebarOpen}>
	<nav>
		<a href="/" class="nav-item active"> Dashboard</a>
		<a href="#" class="nav-item"> Profile</a>
		<a href="#" class="nav-item"> Settings</a>
		<a href="#" class="nav-item"> Logout</a>
	</nav>
</aside>

<!-- MAIN CONTENT -->
<main class="dashboard-content" on:click={() => (sidebarOpen = false)}>
	<slot />
</main>
