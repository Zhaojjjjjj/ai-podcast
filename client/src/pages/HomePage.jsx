import { useEffect, useState } from "react";
import axios from "axios";
import { Loader2 } from "lucide-react";
import PodcastCard from "../components/PodcastCard";

export default function HomePage() {
	const [podcasts, setPodcasts] = useState([]);
	const [loading, setLoading] = useState(true);

	const fetchPodcasts = async () => {
		try {
			const { data } = await axios.get("/api/podcasts");
			setPodcasts(data);
		} catch (error) {
			console.error("Failed to fetch podcasts", error);
		} finally {
			setLoading(false);
		}
	};

	const handleDeletePodcast = (id) => {
		setPodcasts((prev) => prev.filter((p) => p.id !== id));
	};

	useEffect(() => {
		fetchPodcasts();
		const interval = setInterval(fetchPodcasts, 5000); // Poll every 5s
		return () => clearInterval(interval);
	}, []);

	return (
		<div className="max-w-5xl mx-auto">
			<header className="mb-10">
				<h2 className="text-3xl font-serif font-bold mb-2">Your Feed</h2>
				<p className="text-stone-500">Latest AI-curated episodes for you</p>
			</header>

			{loading && podcasts.length === 0 ? (
				<div className="flex justify-center py-20">
					<Loader2 className="animate-spin text-stone-300" size={40} />
				</div>
			) : (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{podcasts.map((podcast) => (
						<PodcastCard key={podcast.id} podcast={podcast} onDelete={handleDeletePodcast} />
					))}

					{podcasts.length === 0 && (
						<div className="col-span-full text-center py-20 bg-stone-50 rounded-3xl border-2 border-dashed border-stone-200">
							<h3 className="text-xl font-bold text-stone-400 mb-2">暂无内容</h3>
							<p className="text-stone-400">创建你的第一个 AI 播客</p>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
