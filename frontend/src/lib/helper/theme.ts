export type Theme = "light" | "dark" | "system";

export function getTheme(): Theme {
	if(typeof localStorage == "undefined") {
		return "system";
	}
	
	return (localStorage.getItem("tuna-theme") as Theme) ?? "system";
}

export function applyTheme(theme: Theme) {
	// root is <html> here
	const root = document.documentElement;

	if(theme === "system"){
		root.removeAttribute("data-theme");
	} else {
		root.dataset.theme = theme;
	}

	if(typeof localStorage !== "undefined"){
		localStorage.setItem("tuna-theme", theme);
	}
}
