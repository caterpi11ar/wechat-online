import { IMAGES_CACHE } from "@/db";
import { resolveDemoImage } from "@/demoImages";
import { isMD5 } from "@/utils";
import { Image, type ImageProps } from "antd";
import { omit } from "lodash-es";
import { type AllHTMLAttributes, type ComponentType, memo, useState } from "react";
import { useAsyncAssetsCache } from "../useAssetsCache";

const whiteImageUrl =
	"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const unavailableImage = "/demo/unavailable.svg";

interface Props<P = AnyObject> extends AllHTMLAttributes<HTMLElement> {
	useAntdImageComponent?: boolean;
	component?: ComponentType<P> | string;
}

const AntdImage = (props: ImageProps) => {
	if (!props.src) {
		return <></>;
	}
	return <Image {...omit(props, "useAntdImageComponent")} wrapperClassName={props.className} />;
};

const HashAssets = (props: Props) => {
	const { src, useAntdImageComponent, component: Component = "img", onError, ...rest } = props;
	const cached = isMD5(src);
	const ready = useAsyncAssetsCache(cached);
	const [failedSrc, setFailedSrc] = useState<string>();

	const resolved = cached
		? IMAGES_CACHE.get(src!) ?? (ready ? unavailableImage : whiteImageUrl)
		: resolveDemoImage(src || whiteImageUrl);
	const usedSrc = resolved === failedSrc ? unavailableImage : resolved;
	if (useAntdImageComponent && Component === "img") {
		return <AntdImage {...(rest as ImageProps)} src={usedSrc} fallback={unavailableImage} onError={onError} />;
	}
	const handleError: typeof onError = (event) => {
		if (usedSrc !== unavailableImage) setFailedSrc(usedSrc);
		onError?.(event);
	};
	return <Component {...rest} src={usedSrc} onError={handleError} />;
};

const MemoHashAssets = memo(HashAssets);

const createHashElement = (component: string) => {
	const HashElement = (props: Props) => <MemoHashAssets {...props} component={component} />;
	return memo(HashElement);
};

export const h = {
	img: createHashElement("img"),
};

export default MemoHashAssets;
