// Profiles and feeds persist these paths in localStorage across deployments.
export const demoImages = {
	star: "/demo/star.svg",
	lake: "/demo/lake.svg",
	sunset: "/demo/sunset.svg",
	orbit: "/demo/orbit.svg",
	moon: "/demo/moon.svg",
	hills: "/demo/hills.svg",
	rail: "/demo/rail.svg",
};

const legacyImages = new Map([
	["ppf1ga.jpg", demoImages.star],
	["pnqqk6.jpg", demoImages.lake],
	["pnqz5x.jpg", demoImages.sunset],
	["pnqxld.jpg", demoImages.orbit],
	["pnr4ub.jpg", demoImages.moon],
	["pnr1bd.jpg", demoImages.hills],
	["pnr1of.jpg", demoImages.rail],
]);

export function resolveDemoImage(src: string) {
	const prefix = "https://cdn-fakeworld.azureedge.net/fakeworld/";
	if (!src.startsWith(prefix)) return src;
	return legacyImages.get(src.slice(prefix.length)) ?? src;
}
