import { useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Home, PlusCircle, Settings, Library, PlayCircle } from "lucide-react";
import Player from "./components/Player";
import HomePage from "./pages/HomePage";
import SettingsPage from "./pages/SettingsPage";
import CreatePage from "./pages/CreatePage";
import { usePlayerStore } from "./store/playerStore";

function App() {
	const location = useLocation();
	const { currentPodcast } = usePlayerStore();

	const navItems = [
		{ icon: Home, label: "Home", path: "/" },
		{ icon: PlusCircle, label: "New", path: "/create" },
		{ icon: Library, label: "Library", path: "/library" }, // Placeholder
		{ icon: Settings, label: "Settings", path: "/settings" },
	];

	return (
		<div className="min-h-screen bg-paper text-ink flex flex-col md:flex-row">
			{/* Sidebar */}
			<nav className="w-full md:w-64 bg-stone-100 border-r border-stone-200 p-6 flex flex-col md:h-screen sticky top-0">
				<div className="mb-8">
					<h1 className="text-2xl font-serif font-bold flex items-center gap-2">
						<div className="w-8 h-8 bg-ink text-white rounded-lg flex items-center justify-center">
							<PlayCircle size={20} />
						</div>
						AI Podcast
					</h1>
				</div>

				<div className="space-y-2 flex-1">
					{navItems.map((item) => {
						const isActive = location.pathname === item.path;
						return (
							<Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? "bg-white shadow-sm text-ink font-medium" : "text-stone-600 hover:bg-stone-200/50"}`}>
								<item.icon size={20} />
								{item.label}
							</Link>
						);
					})}
				</div>
			</nav>

			{/* Main Content */}
			<main className="flex-1 p-6 md:p-10 overflow-y-auto pb-32">
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/create" element={<CreatePage />} />
					<Route path="/settings" element={<SettingsPage />} />
					<Route path="*" element={<div className="text-center mt-20">Coming Soon</div>} />
				</Routes>
			</main>

			{/* Player */}
			{currentPodcast && <Player />}
		</div>
	);
}

export default App;
