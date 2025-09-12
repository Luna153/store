"use client";

import { SessionProvider } from "next-auth/react";
import React from "react";

// 這是一個客戶端元件，用於提供 SessionContext
export default function NextAuthSessionProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	return <SessionProvider>{children}</SessionProvider>;
}
