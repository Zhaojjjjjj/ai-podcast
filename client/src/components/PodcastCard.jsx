import { Play, Clock, FileText, Trash2 } from "lucide-react";
import { usePlayerStore } from "../store/playerStore";
import axios from "axios";
import { useState } from "react";

export default function PodcastCard({ podcast, onDelete }) {
	const { playPodcast, currentPodcast, isPlaying } = usePlayerStore();
	const [deleting, setDeleting] = useState(false);

	const isCurrent = currentPodcast?.id === podcast.id;

	const handleDelete = async () => {
		if (!confirm(`确定要删除 "${podcast.title}" 吗？`)) return;

		setDeleting(true);
		try {
			await axios.delete(`/api/podcasts/${podcast.id}`);
			if (onDelete) onDelete(podcast.id);
		} catch (error) {
			alert("删除失败");
		} finally {
			setDeleting(false);
		}
	};

	return (
		<div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-all group">
			<div className="flex justify-between items-start mb-4">
				<div className="bg-stone-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider text-stone-500">{podcast.status}</div>
				<span className="text-xs text-stone-400">{new Date(podcast.createdAt).toLocaleDateString()}</span>
			</div>

			<h3 className="font-serif text-xl font-bold mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">{podcast.title}</h3>

			<p className="text-sm text-stone-500 mb-6 line-clamp-3">{podcast.summary || "Processing..."}</p>

			<div className="flex items-center justify-between mt-auto">
				<div className="flex gap-3">
					{podcast.status === "COMPLETED" ? (
						<button onClick={() => (isCurrent && isPlaying ? usePlayerStore.getState().pause() : playPodcast(podcast))} className="flex items-center gap-2 bg-ink text-white px-4 py-2 rounded-full hover:bg-stone-800 transition-colors">
							{isCurrent && isPlaying ? <span className="w-3 h-3 bg-white rounded-sm animate-pulse" /> : <Play size={16} fill="white" />}
							<span className="text-sm font-medium">播放</span>
						</button>
					) : (
						<div className="text-stone-400 text-sm italic">正在生成中...</div>
					)}
				</div>

				<div className="flex gap-2">
					<button onClick={handleDelete} disabled={deleting} className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-full transition-colors disabled:opacity-50" title="删除">
						<Trash2 size={18} />
					</button>
				</div>
			</div>
		</div>
	);
}
