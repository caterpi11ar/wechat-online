import { initDBImagesCacheStore } from "@/db";
import { useEffect, useState } from "react";

export function useAsyncAssetsCache(run?: boolean) {
	const [ready, setReady] = useState(false);

	useEffect(() => {
		if (run) {
			initDBImagesCacheStore().then(() => setReady(true));
		}
	}, [run]);
	return ready;
}
