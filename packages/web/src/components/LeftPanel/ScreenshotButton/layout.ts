export type Dimensions = {
	width: number;
	height: number;
};

export type ScreenshotTransform = {
	scale: number;
	transform?: string;
	transformOrigin?: string;
};

export function computeScreenshotTransform(
	screenSize: Dimensions,
	viewport: Dimensions,
): ScreenshotTransform {
	if (
		screenSize.width <= 0 ||
		screenSize.height <= 0 ||
		viewport.width <= 0 ||
		viewport.height <= 0
	) {
		return { scale: 1 };
	}

	const scale = Math.min(1, viewport.width / screenSize.width, viewport.height / screenSize.height);
	if (scale < 1) {
		return {
			scale,
			transform: `scale(${scale})`,
			transformOrigin: "bottom center",
		};
	}

	return { scale: 1 };
}
