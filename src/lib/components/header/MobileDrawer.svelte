<script lang="ts">
	import { resolve } from '$app/paths';
	import { categories } from '$lib/data/categories';
	import { onMount } from 'svelte';
	import { fly, fade } from 'svelte/transition';

	let {
		openCategory = null,
		onClose,
		onToggleCategory
	}: {
		openCategory?: string | null;
		onClose: () => void;
		onToggleCategory: (id: string) => void;
	} = $props();

	let drawerEl: HTMLElement;

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			onClose();
			return;
		}

		if (e.key !== 'Tab' || !drawerEl) return;

		const focusable = drawerEl.querySelectorAll<HTMLElement>(
			'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
		);
		if (!focusable.length) return;

		const first = focusable[0];
		const last = focusable[focusable.length - 1];

		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	}

	onMount(() => {
		const prev = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const closeBtn = drawerEl?.querySelector<HTMLElement>('button[aria-label="Close menu"]');
		closeBtn?.focus();

		return () => {
			document.body.style.overflow = prev;
		};
	});
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="fixed inset-0 z-400" aria-hidden="false">
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div class="absolute inset-0 bg-black/40" onclick={onClose} transition:fade={{ duration: 200 }}></div>
	<div
		class="absolute top-0 bottom-0 left-0 flex w-75 max-w-[85vw] flex-col overflow-y-auto bg-header-bg"
		role="dialog"
		aria-modal="true"
		aria-label="Navigation menu"
		bind:this={drawerEl}
		transition:fly={{ x: -300, duration: 250 }}
	>
		<!-- Close button -->
		<button
			class="self-end p-4 text-xl text-text transition-colors duration-150 hover:text-accent"
			type="button"
			aria-label="Close menu"
			onclick={onClose}
		>
			<i class="ph ph-x" aria-hidden="true"></i>
		</button>

		<!-- Nav -->
		<nav class="flex-1 px-4" aria-label="Mobile navigation">
			<ul class="list-none">
				{#each categories as cat (cat.id)}
					<li>
						{#if cat.children?.length}
							<button
								class="flex w-full items-center justify-between border-b border-border py-4 text-left text-base text-text transition-colors duration-150 hover:text-accent"
								onclick={() => onToggleCategory(cat.id)}
							>
								{cat.name}
								<i
									class="ph ph-caret-down inline-flex shrink-0 text-sm transition-transform duration-150"
									class:rotate-180={openCategory === cat.id}
									aria-hidden="true"
								></i>
							</button>
							{#if openCategory === cat.id}
								<div class="pl-4">
									{#each cat.children as child (child.id)}
										<a
											href="{resolve('/products/')}?category={child.slug}"
											class="block py-3 text-sm text-text-muted transition-colors duration-150 hover:text-accent"
											onclick={onClose}
										>
											{child.name}
										</a>
									{/each}
								</div>
							{/if}
						{:else}
							<a
								href="{resolve('/products/')}?category={cat.slug}"
								class="flex items-center justify-between border-b border-border py-4 text-base text-text transition-colors duration-150 hover:text-accent"
								onclick={onClose}
							>
								{cat.name}
							</a>
						{/if}
					</li>
				{/each}
				<li class="mt-4">
					<a
						href={resolve('/event/')}
						class="flex items-center justify-between border-b border-border py-4 text-base text-text transition-colors duration-150 hover:text-accent"
						onclick={onClose}
					>
						Event
					</a>
				</li>
				<li>
					<button
						class="flex w-full items-center justify-between border-b border-border py-4 text-left text-base text-text transition-colors duration-150 hover:text-accent"
						onclick={() => onToggleCategory('board')}
					>
						Board
						<i
							class="ph ph-caret-down inline-flex shrink-0 text-sm transition-transform duration-150"
							class:rotate-180={openCategory === 'board'}
							aria-hidden="true"
						></i>
					</button>
					{#if openCategory === 'board'}
						<div class="pl-4">
							<a
								href={resolve('/board/notices/')}
								class="block py-3 text-sm text-text-muted transition-colors duration-150 hover:text-accent"
								onclick={onClose}
							>
								Notice
							</a>
							<a
								href={resolve('/board/')}
								class="block py-3 text-sm text-text-muted transition-colors duration-150 hover:text-accent"
								onclick={onClose}
							>
								FAQ
							</a>
						</div>
					{/if}
				</li>
				<li>
					<a
						href={resolve('/board/')}
						class="flex items-center justify-between border-b border-border py-4 text-base text-text transition-colors duration-150 hover:text-accent"
						onclick={onClose}
					>
						Service
					</a>
				</li>
			</ul>
		</nav>

		<!-- Utility links -->
		<div class="flex flex-col gap-2 border-t border-border p-4">
			<a
				href={resolve('/auth/login/')}
				class="text-sm text-text-muted transition-colors duration-150 hover:text-text"
				onclick={onClose}>Sign in</a
			>
			<a
				href={resolve('/my/orders/')}
				class="text-sm text-text-muted transition-colors duration-150 hover:text-text"
				onclick={onClose}>Orders</a
			>
			<a
				href={resolve('/my/')}
				class="text-sm text-text-muted transition-colors duration-150 hover:text-text"
				onclick={onClose}>Coupons</a
			>
		</div>
	</div>
</div>
