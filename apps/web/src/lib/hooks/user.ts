import { useCallback, useSyncExternalStore } from "react";
import { ENABLE_AUTH_PAYWALL } from "~/lib/config/feature-flags";
import { useSession } from "../auth/auth-client";

export function useUser() {
	const session = useSession();
	if (!ENABLE_AUTH_PAYWALL) {
		return null;
	}

	return session.data?.user ?? null;
}

export function useSupporterStatus(until: Date | null | undefined) {
	const expiry = until?.getTime() ?? 0;
	const subscribe = useCallback((notify: () => void) => {
		if (!expiry || expiry <= Date.now()) return () => {};
		let timer: ReturnType<typeof setTimeout>;
		const check = () => {
			const remaining = expiry - Date.now();
			if (remaining > 0) {
				timer = setTimeout(check, Math.min(remaining, 2_147_483_647));
			} else {
				notify();
			}
		};
		check();
		return () => clearTimeout(timer);
	}, [expiry]);

	return useSyncExternalStore(subscribe, () => expiry > Date.now(), () => false);
}

export function useIsUserSupporter() {
	return useSupporterStatus(useUser()?.supporterUntil);
}
