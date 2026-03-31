<script lang="ts">
	import PromoBanner from './PromoBanner.svelte';
	import TopBar from './TopBar.svelte';
	import MainRow from './MainRow.svelte';
	import CategoryNav from './CategoryNav.svelte';
	import MobileDrawer from './MobileDrawer.svelte';

	let drawerOpen = $state(false);
	let searchExpanded = $state(false);
	let openCategory = $state<string | null>(null);

	function toggleDrawer() {
		drawerOpen = !drawerOpen;
		if (!drawerOpen) openCategory = null;
	}

	function toggleSearch() {
		searchExpanded = !searchExpanded;
	}

	function toggleCategory(id: string) {
		openCategory = openCategory === id ? null : id;
	}
</script>

<header class="sticky top-0 z-200 min-w-80 border-b border-border bg-header-bg">
	<PromoBanner />
	<TopBar />
	<MainRow
		{drawerOpen}
		{searchExpanded}
		onToggleDrawer={toggleDrawer}
		onToggleSearch={toggleSearch}
	/>
	<CategoryNav />
</header>

{#if drawerOpen}
	<MobileDrawer {openCategory} onClose={toggleDrawer} onToggleCategory={toggleCategory} />
{/if}
