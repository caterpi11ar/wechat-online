import PlayFilledSVG from "@/assets/play-filled.svg?react";
import { h } from "@/components/HashAssets";
import type { IConversationTypeImage } from "@/stateV2/conversation";
import type { IStateProfile } from "@/stateV2/profile";
import { memo, useState } from "react";
import { twJoin } from "tailwind-merge";
import CommonBlock from "./CommonBlock";

type Props = {
	imageInfo: IConversationTypeImage["imageInfo"];
	upperText: IConversationTypeImage["upperText"];
	senderId: IStateProfile["id"];
	role: IConversationTypeImage["role"];
	isVideo?: boolean;
};

const Image = ({ imageInfo, upperText, senderId, role, isVideo }: Props) => {
	const [portrait, setPortrait] = useState(false);
	if (!imageInfo) return null;

	return (
		<CommonBlock
			upperText={upperText}
			senderId={senderId}
			innerBlockClassName={twJoin("p-0 flex", role === "mine" ? "justify-end" : "justify-start")}
		>
			<div
				className={twJoin(
					portrait ? "max-w-[40%]" : "max-w-[80%]",
					isVideo && "relative",
				)}
			>
				<h.img
					src={imageInfo}
					className="rounded object-contain object-center"
					onLoad={({ currentTarget }) => {
						if (currentTarget instanceof HTMLImageElement) {
							setPortrait(currentTarget.naturalHeight > currentTarget.naturalWidth);
						}
					}}
				/>
				{isVideo && (
					<div className="-translate-x-1/2 -translate-y-1/2 absolute top-1/2 left-1/2 cursor-pointer rounded-full border border-white p-1">
						<PlayFilledSVG fill="white" width={32} height={32} />
					</div>
				)}
			</div>
		</CommonBlock>
	);
};

export default memo(Image);
