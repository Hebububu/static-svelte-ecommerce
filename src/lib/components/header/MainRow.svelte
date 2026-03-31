<script lang="ts">
	import { resolve } from '$app/paths';
	import { cart } from '$lib/stores/cart.svelte';
	import { slide } from 'svelte/transition';

	let {
		drawerOpen = false,
		searchExpanded = false,
		onToggleDrawer,
		onToggleSearch
	}: {
		drawerOpen?: boolean;
		searchExpanded?: boolean;
		onToggleDrawer: () => void;
		onToggleSearch: () => void;
	} = $props();
</script>

<div class="border-b border-border bg-header-main">
	<div
		class="container flex h-16 items-center gap-2 desktop:grid desktop:grid-cols-[160px_1fr_160px] desktop:gap-4"
	>
		<!-- Hamburger (mobile) -->
		<button
			class="flex h-10 w-10 shrink-0 items-center justify-center text-xl text-text transition-colors duration-150 hover:text-accent desktop:hidden"
			type="button"
			aria-label="Open menu"
			aria-expanded={drawerOpen}
			onclick={onToggleDrawer}
		>
			<i class="ph ph-list" aria-hidden="true"></i>
		</button>

		<!-- Logo -->
		<a
			href={resolve('/')}
			class="mr-auto shrink-0 text-xl font-bold text-primary transition-opacity duration-150 hover:opacity-80 desktop:mr-0"
			aria-label="Go to homepage"
		>
			Logo
		</a>

		<!-- Desktop search -->
		<form
			class="mx-auto hidden h-11 w-full max-w-120 items-center rounded-full border border-border bg-white px-4 transition-colors duration-150 focus-within:border-accent desktop:flex"
			role="search"
			action={resolve('/search/')}
			method="get"
		>
			<input
				class="min-w-0 flex-1 border-none bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
				type="search"
				name="q"
				placeholder="Search..."
				aria-label="Search products"
				autocomplete="off"
			/>
			<button
				class="flex shrink-0 items-center justify-center text-lg text-text-muted transition-colors duration-150 hover:text-accent"
				type="submit"
				aria-label="Submit search"
			>
				<i class="ph ph-magnifying-glass" aria-hidden="true"></i>
			</button>
		</form>

		<!-- Actions -->
		<div class="flex shrink-0 items-center gap-2 desktop:justify-end">
			<!-- Search toggle (mobile) -->
			<button
				class="flex h-10 w-10 items-center justify-center text-xl text-text transition-colors duration-150 hover:text-accent desktop:hidden"
				type="button"
				aria-label="Search"
				aria-expanded={searchExpanded}
				onclick={onToggleSearch}
			>
				<i class="ph ph-magnifying-glass" aria-hidden="true"></i>
			</button>

			<!-- My page -->
			<a
				class="flex h-10 w-10 items-center justify-center text-xl text-text transition-colors duration-150 hover:text-accent"
				href={resolve('/my/')}
				aria-label="My page"
			>
				<i class="ph ph-user" aria-hidden="true"></i>
			</a>

			<!-- Cart -->
			<a
				class="relative flex h-10 w-10 items-center justify-center text-xl text-text transition-colors duration-150 hover:text-accent"
				href={resolve('/cart/')}
				aria-label="Cart"
			>
				<i class="ph ph-shopping-cart" aria-hidden="true"></i>
				{#if cart.mounted && cart.count > 0}
					<span
						class="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-xs leading-none font-bold text-white"
						aria-hidden="true"
					>
						{cart.count}
					</span>
				{/if}
			</a>
		</div>
	</div>

	<!-- Expandable search (mobile) -->
	{#if searchExpanded}
		<div class="border-t border-border py-3" transition:slide={{ duration: 200 }}>
			<form
				class="container flex items-center gap-3"
				role="search"
				action={resolve('/search/')}
				method="get"
			>
				<input
					class="h-11 flex-1 rounded-full border border-border bg-header-bg px-4 text-sm text-text transition-colors duration-150 outline-none placeholder:text-text-muted focus:border-accent"
					type="search"
					name="q"
					placeholder="Search..."
					aria-label="Search products"
					autocomplete="off"
				/>
				<button
					class="flex shrink-0 items-center justify-center text-lg text-text-muted transition-colors duration-150 hover:text-accent"
					type="submit"
					aria-label="Submit search"
				>
					<i class="ph ph-magnifying-glass" aria-hidden="true"></i>
				</button>
				<button
					class="flex shrink-0 items-center justify-center text-lg text-text-muted transition-colors duration-150 hover:text-accent"
					type="button"
					aria-label="Close search"
					onclick={onToggleSearch}
				>
					<i class="ph ph-x" aria-hidden="true"></i>
				</button>
			</form>
		</div>
	{/if}
</div>
