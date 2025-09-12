// "use client";

// import { useSession, signIn, signOut } from "next-auth/react";

// import { Button } from "@/components/ui/button";
// import {
// 	Card,
// 	CardAction,
// 	CardContent,
// 	CardDescription,
// 	CardFooter,
// 	CardHeader,
// 	CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export default function Home() {
// 	const { data: session } = useSession();
// 	if (session) {
// 		return (
// 			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 space-y-4">
// 				<h1 className="text-3xl font-bold">歡迎，{session.user?.name}！</h1>
// 				<p className="text-gray-600">您的信箱是：{session.user?.email}</p>
// 				<button
// 					onClick={() => signOut()}
// 					className="px-4 py-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition duration-300"
// 				>
// 					登出
// 				</button>
// 			</div>
// 		);
// 	}
// 	return (
// 		<>
// 			<div className="w-lg max-w-2xl mx-auto mt-20">
// 				<Card className="w-full max-w-sm">
// 					<CardHeader>
// 						<CardTitle>Login to your account</CardTitle>
// 						<CardDescription>
// 							Enter your email below to login to your account
// 						</CardDescription>
// 						<CardAction>
// 							<Button variant="link">Sign Up</Button>
// 						</CardAction>
// 					</CardHeader>
// 					<CardContent>
// 						<form>
// 							<div className="flex flex-col gap-6">
// 								<div className="grid gap-2">
// 									<Label htmlFor="email">Name</Label>
// 									<Input
// 										id="name"
// 										type="text"
// 										placeholder="your name"
// 										required
// 									/>
// 								</div>
// 								{/* <Label htmlFor="email">Email</Label>
// 									<Input
// 										id="email"
// 										type="email"
// 										placeholder="m@example.com"
// 										required
// 									/>
// 								</div> */}
// 								<div className="grid gap-2">
// 									<div className="flex items-center">
// 										<Label htmlFor="password">Password</Label>
// 										<a
// 											href="#"
// 											className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
// 										>
// 											Forgot your password?
// 										</a>
// 									</div>
// 									<Input id="password" type="password" required />
// 								</div>
// 							</div>
// 						</form>
// 					</CardContent>
// 					<CardFooter className="flex-col gap-2">
// 						<Button type="submit" className="w-full">
// 							Login
// 						</Button>
// 						<Button
// 							variant="outline"
// 							className="w-full"
// 							onClick={() => signIn("google")}
// 						>
// 							Login with Google
// 						</Button>
// 					</CardFooter>
// 				</Card>
// 			</div>
// 		</>
// 		// <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
// 		//   <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
// 		//     <Image
// 		//       className="dark:invert"
// 		//       src="/next.svg"
// 		//       alt="Next.js logo"
// 		//       width={180}
// 		//       height={38}
// 		//       priority
// 		//     />
// 		//     <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
// 		//       <li className="mb-2 tracking-[-.01em]">
// 		//         Get started by editing{" "}
// 		//         <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
// 		//           src/app/page.tsx
// 		//         </code>
// 		//         .
// 		//       </li>
// 		//       <li className="tracking-[-.01em]">
// 		//         Save and see your changes instantly.
// 		//       </li>
// 		//     </ol>

// 		//     <div className="flex gap-4 items-center flex-col sm:flex-row">
// 		//       <a
// 		//         className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
// 		//         href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// 		//         target="_blank"
// 		//         rel="noopener noreferrer"
// 		//       >
// 		//         <Image
// 		//           className="dark:invert"
// 		//           src="/vercel.svg"
// 		//           alt="Vercel logomark"
// 		//           width={20}
// 		//           height={20}
// 		//         />
// 		//         Deploy now
// 		//       </a>
// 		//       <a
// 		//         className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
// 		//         href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// 		//         target="_blank"
// 		//         rel="noopener noreferrer"
// 		//       >
// 		//         Read our docs
// 		//       </a>
// 		//     </div>
// 		//   </main>
// 		//   <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
// 		//     <a
// 		//       className="flex items-center gap-2 hover:underline hover:underline-offset-4"
// 		//       href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// 		//       target="_blank"
// 		//       rel="noopener noreferrer"
// 		//     >
// 		//       <Image
// 		//         aria-hidden
// 		//         src="/file.svg"
// 		//         alt="File icon"
// 		//         width={16}
// 		//         height={16}
// 		//       />
// 		//       Learn
// 		//     </a>
// 		//     <a
// 		//       className="flex items-center gap-2 hover:underline hover:underline-offset-4"
// 		//       href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// 		//       target="_blank"
// 		//       rel="noopener noreferrer"
// 		//     >
// 		//       <Image
// 		//         aria-hidden
// 		//         src="/window.svg"
// 		//         alt="Window icon"
// 		//         width={16}
// 		//         height={16}
// 		//       />
// 		//       Examples
// 		//     </a>
// 		//     <a
// 		//       className="flex items-center gap-2 hover:underline hover:underline-offset-4"
// 		//       href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// 		//       target="_blank"
// 		//       rel="noopener noreferrer"
// 		//     >
// 		//       <Image
// 		//         aria-hidden
// 		//         src="/globe.svg"
// 		//         alt="Globe icon"
// 		//         width={16}
// 		//         height={16}
// 		//       />
// 		//       Go to nextjs.org →
// 		//     </a>
// 		//   </footer>
// 		// </div>
// 	);
// }
"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
	const { data: session } = useSession();

	if (session) {
		return (
			<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 space-y-4">
				<h1 className="text-3xl font-bold">歡迎，{session.user?.name}！</h1>
				<p className="text-gray-600">您的信箱是：{session.user?.email}</p>
				<button
					onClick={() => signOut()}
					className="px-4 py-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition duration-300"
				>
					登出
				</button>
			</div>
		);
	}

	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 space-y-4">
			<h1 className="text-3xl font-bold">尚未登入</h1>
			<button
				onClick={() => signIn("google")}
				className="px-4 py-2 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition duration-300"
			>
				使用 Google 登入
			</button>
		</div>
	);
}
