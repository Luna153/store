import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// 設定 Auth.js 的選項
const authOptions = {
	providers: [
		GoogleProvider({
			clientId: process.env.GOOGLE_CLIENT_ID as string,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
			authorization: { params: { prompt: "consent" } },
		}),
	],
	// 這是一個用於簽名和加密 Session Cookie 的密鑰
	// 在部署到 Vercel 時，這個變數必須設定
	secret: process.env.AUTH_SECRET,

	cookies: {
		csrfToken: {
			name: "next-auth.csrf-token",
			options: {
				httpOnly: true,
				sameSite: "lax",
				path: "/",
				secure: true, // 在生產環境中需要
			},
		},
		pkceCodeVerifier: {
			name: "next-auth.pkce.code_verifier",
			options: {
				httpOnly: true,
				sameSite: "lax",
				path: "/",
				secure: true,
			},
		},
	},
};

// 匯出處理函式來處理所有 /api/auth 的請求
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
