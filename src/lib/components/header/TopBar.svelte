<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<div class="hidden border-b border-border bg-header-bg desktop:block">
	<div class="container flex h-9 items-center justify-end">
		<nav class="flex items-center" aria-label="Utility navigation">
			<a
				href={resolve('/auth/login/')}
				class="px-3 text-xs text-text-muted transition-colors duration-150 hover:text-accent"
			>
				Sign in
			</a>
			<span class="px-1 text-separator" aria-hidden="true">|</span>
			<a
				href={resolve('/my/orders/')}
				class="px-3 text-xs text-text-muted transition-colors duration-150 hover:text-accent"
			>
				Orders
			</a>
			<span class="px-1 text-separator" aria-hidden="true">|</span>
			<a
				href={resolve('/my/')}
				class="px-3 text-xs text-text-muted transition-colors duration-150 hover:text-accent"
			>
				My Page
			</a>
			<span class="px-1 text-separator" aria-hidden="true">|</span>
			<a
				href={resolve('/my/')}
				class="px-3 text-xs text-text-muted transition-colors duration-150 hover:text-accent"
			>
				Coupons
			</a>
		</nav>
	</div>
</div>
