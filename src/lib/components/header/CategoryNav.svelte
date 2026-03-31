<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { categories } from '$lib/data/categories';

	function isActive(slug: string): boolean {
		return page.url.searchParams.get('category') === slug;
	}

	function isCurrentPath(path: string): boolean {
		return page.url.pathname.startsWith(path);
	}
</script>

<!-- Desktop (960px~): single row, scrollable. Wide (1200px+): full nav with dropdowns -->
<nav class="hidden bg-header-bg desktop:block" aria-label="Main navigation">
	<div class="container">
		<ul class="flex list-none gap-6 overflow-x-auto py-2 wide:overflow-x-visible">
			{#each categories as cat (cat.id)}
				<li class="group relative">
					<a
						href="{resolve('/products/')}?category={cat.slug}"
						class="flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:text-accent {isActive(cat.slug) ? 'text-accent' : 'text-text'}"
						aria-current={isActive(cat.slug) ? 'page' : undefined}
					>
						{cat.name}
						{#if cat.children?.length}
							<i
								class="ph ph-caret-down hidden text-xs transition-transform duration-150 group-hover:rotate-180 wide:inline-flex"
								aria-hidden="true"
							></i>
						{/if}
					</a>
					{#if cat.children?.length}
						<div
							class="absolute top-full left-0 z-100 hidden min-w-40 rounded-base border border-border bg-background py-2 shadow-base wide:group-focus-within:block wide:group-hover:block"
						>
							{#each cat.children as child (child.id)}
								<a
									href="{resolve('/products/')}?category={child.slug}"
									class="block px-4 py-2 text-sm whitespace-nowrap text-text transition-colors duration-150 hover:bg-surface hover:text-accent"
								>
									{child.name}
								</a>
							{/each}
						</div>
					{/if}
				</li>
			{/each}

			<!-- Separator + Event / Board / Service -->
			<li class="ml-auto">
				<a
					href={resolve('/event/')}
					class="flex items-center py-2 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:text-accent {isCurrentPath('/event') ? 'text-accent' : 'text-text'}"
					aria-current={isCurrentPath('/event') ? 'page' : undefined}
				>
					Event
				</a>
			</li>
			<li class="group relative">
				<a
					href={resolve('/board/')}
					class="flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap text-text transition-colors duration-150 hover:text-accent"
				>
					Board
					<i
						class="ph ph-caret-down hidden text-xs transition-transform duration-150 group-hover:rotate-180 wide:inline-flex"
						aria-hidden="true"
					></i>
				</a>
				<div
					class="absolute top-full left-0 z-100 hidden min-w-40 rounded-base border border-border bg-background py-2 shadow-base wide:group-focus-within:block wide:group-hover:block"
				>
					<a
						href={resolve('/board/notices/')}
						class="block px-4 py-2 text-sm whitespace-nowrap text-text transition-colors duration-150 hover:bg-surface hover:text-accent"
					>
						Notice
					</a>
					<a
						href={resolve('/board/')}
						class="block px-4 py-2 text-sm whitespace-nowrap text-text transition-colors duration-150 hover:bg-surface hover:text-accent"
					>
						FAQ
					</a>
				</div>
			</li>
			<li>
				<a
					href={resolve('/board/')}
					class="flex items-center py-2 text-sm font-medium whitespace-nowrap text-text transition-colors duration-150 hover:text-accent"
				>
					Service
				</a>
			</li>
		</ul>
	</div>
</nav>

<style>
	/* Hide scrollbar for clean single-row look on tablet */
	ul {
		scrollbar-width: none;
	}
	ul::-webkit-scrollbar {
		display: none;
	}
</style>
