import { useEffect, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useCookie(name: string): string | undefined {
	const [cookieValue, setCookieValue] = useState<string | undefined>(undefined);

	const fallback = useSyncExternalStore(
		subscribe,
		() => {
			if ("cookieStore" in window) return undefined;
			const prefix = name + "=";
			return document.cookie
				.split("; ")
				.find((item) => item.startsWith(prefix))
				?.slice(prefix.length);
		},
		() => undefined,
	);

	useEffect(() => {
		if (!("cookieStore" in window)) return;

		const initializeCookie = async () => {
			try {
				const cookie = await cookieStore.get(name);
				setCookieValue(cookie?.value);
			} catch (error) {
				console.error("Error reading cookie:", error);
				setCookieValue(undefined);
			}
		};

		initializeCookie();

		const handleCookieChange = (event: CookieChangeEvent) => {
			const changedCookie = event.changed.find(
				(cookie) => cookie.name === name,
			);
			const deletedCookie = event.deleted.find(
				(cookie) => cookie.name === name,
			);

			if (changedCookie) {
				setCookieValue(changedCookie.value);
			} else if (deletedCookie) {
				setCookieValue(undefined);
			}
		};

		cookieStore.addEventListener("change", handleCookieChange);

		return () => {
			cookieStore.removeEventListener("change", handleCookieChange);
		};
	}, [name]);

	return fallback ?? cookieValue;
}
