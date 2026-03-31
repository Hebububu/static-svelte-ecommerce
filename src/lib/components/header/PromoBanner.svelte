<script lang="ts">
	const slides = [
		'Free shipping on all orders over $50 — shop now',
		'Sign up today and receive an exclusive welcome coupon',
		'Refer a friend and both of you earn store credit',
		'Follow our channel for the latest deals and discounts'
	];
</script>

<div
	class="banner h-10 overflow-hidden bg-banner-bg text-white"
	role="region"
	aria-label="Promotions"
>
	<p class="sr-only">{slides[0]}</p>

	<div
		class="track h-40 animate-banner-scroll will-change-transform motion-reduce:animate-none motion-reduce:will-change-auto"
		aria-hidden="true"
	>
		{#each slides as text (text)}
			<div class="flex h-10 items-center justify-center px-4 text-center text-sm">
				{text}
			</div>
		{/each}
	</div>
</div>

<style>
	/* WCAG 2.2.2: Pause auto-rotating content on hover/focus */
	.banner:hover .track,
	.banner:focus-within .track {
		animation-play-state: paused;
	}
</style>
