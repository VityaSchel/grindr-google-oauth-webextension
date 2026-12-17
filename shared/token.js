(() => {
	"use strict";

	// GeckoView apps may open this page as a plain resource, without extension APIs
	const api =
		typeof browser !== "undefined"
			? browser
			: typeof chrome !== "undefined"
				? chrome
				: null;

	const decode = (value) => {
		try {
			return decodeURIComponent(value);
		} catch {
			return "";
		}
	};

	const takeFromBackground = async () => {
		if (!api?.runtime?.sendMessage) return "";
		try {
			const reply = await api.runtime.sendMessage({ type: "take-token" });
			return typeof reply?.token === "string" ? reply.token : "";
		} catch {
			return "";
		}
	};

	const fromHash = decode(location.hash.slice(1));
	if (location.hash) {
		try {
			history.replaceState(null, "", location.pathname);
		} catch {
			location.hash = "";
		}
	}

	if (fromHash) {
		window.__grindrOauthUi.showToken(fromHash);
		return;
	}
	takeFromBackground().then((token) =>
		window.__grindrOauthUi.showToken(token),
	);
})();
