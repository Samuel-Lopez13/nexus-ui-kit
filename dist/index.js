import { jsx as e } from "react/jsx-runtime";
//#region src/Avatar.tsx
function t({ name: t = "", size: n = 36, color: r, className: i = "" }) {
	let a = t.split(" ").filter(Boolean).map((e) => e[0]).join("").slice(0, 2).toUpperCase(), o = a.length > 1;
	return /* @__PURE__ */ e("div", {
		role: "img",
		"aria-label": t || "Avatar",
		className: `flex items-center justify-center rounded-full text-white font-bold shrink-0 ${i}`,
		style: {
			width: n,
			height: n,
			backgroundColor: r ?? "#2563EB",
			fontSize: o ? n * .38 : n * .5,
			letterSpacing: o ? "-0.05em" : "0"
		},
		children: a || "?"
	});
}
//#endregion
export { t as Avatar };

//# sourceMappingURL=index.js.map