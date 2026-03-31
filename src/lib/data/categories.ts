import type { Category } from '$lib/types';

export const categories: Category[] = [
	{
		id: 'smartphones',
		name: 'Smartphones',
		slug: 'smartphones',
		children: [
			{ id: 'smartphones-iphone', name: 'iPhone', slug: 'iphone' },
			{ id: 'smartphones-galaxy', name: 'Galaxy', slug: 'galaxy' },
			{ id: 'smartphones-pixel', name: 'Pixel', slug: 'pixel' }
		]
	},
	{
		id: 'tablets',
		name: 'Tablets',
		slug: 'tablets',
		children: [
			{ id: 'tablets-ipad', name: 'iPad', slug: 'ipad' },
			{ id: 'tablets-galaxy-tab', name: 'Galaxy Tab', slug: 'galaxy-tab' }
		]
	},
	{
		id: 'laptops',
		name: 'Laptops',
		slug: 'laptops',
		children: [
			{ id: 'laptops-macbook', name: 'MacBook', slug: 'macbook' },
			{ id: 'laptops-galaxy-book', name: 'Galaxy Book', slug: 'galaxy-book' },
			{ id: 'laptops-surface', name: 'Surface', slug: 'surface' }
		]
	},
	{
		id: 'wearables',
		name: 'Wearables',
		slug: 'wearables',
		children: [
			{ id: 'wearables-apple-watch', name: 'Apple Watch', slug: 'apple-watch' },
			{ id: 'wearables-galaxy-watch', name: 'Galaxy Watch', slug: 'galaxy-watch' },
			{ id: 'wearables-airpods', name: 'AirPods', slug: 'airpods' }
		]
	},
	{
		id: 'accessories',
		name: 'Accessories',
		slug: 'accessories',
		children: [
			{ id: 'acc-cases', name: 'Cases', slug: 'cases' },
			{ id: 'acc-chargers', name: 'Chargers', slug: 'chargers' },
			{ id: 'acc-cables', name: 'Cables', slug: 'cables' },
			{ id: 'acc-screen-protectors', name: 'Screen Protectors', slug: 'screen-protectors' }
		]
	},
	{
		id: 'audio',
		name: 'Audio',
		slug: 'audio',
		children: [
			{ id: 'audio-headphones', name: 'Headphones', slug: 'headphones' },
			{ id: 'audio-speakers', name: 'Speakers', slug: 'speakers' },
			{ id: 'audio-earbuds', name: 'Earbuds', slug: 'earbuds' }
		]
	}
];
