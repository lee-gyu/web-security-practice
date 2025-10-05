import { defineConfig } from "vite";

export default defineConfig({
	server: {
		headers: {
			// style 관련 src url을 모두 차단
			// "Content-Security-Policy": "style-src none",
			"Content-Security-Policy": "default-src 'self';",
		},
	},
});
