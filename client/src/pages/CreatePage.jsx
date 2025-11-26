import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link as LinkIcon, Mic, FileText } from "lucide-react";

export default function CreatePage() {
	const [url, setUrl] = useState("");
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			await axios.post("/api/podcasts", { url });
			navigate("/");
		} catch (error) {
			alert("Failed to create podcast");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="max-w-2xl mx-auto">
			<header className="mb-10">
				<h2 className="text-3xl font-serif font-bold mb-2">New Episode</h2>
				<p className="text-stone-500">Turn any article into a podcast</p>
			</header>

			<form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
				<div className="mb-8">
					<label className="block text-sm font-bold text-stone-700 mb-2">Article URL</label>
					<div className="relative">
						<LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
						<input type="url" required value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/article..." className="w-full pl-12 pr-4 py-4 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink focus:ring-0 transition-all font-mono text-sm" />
					</div>
				</div>

				<div className="grid grid-cols-2 gap-6 mb-8">
					<div>
						<label className="block text-sm font-bold text-stone-700 mb-2">Summary Style</label>
						<select className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink">
							<option value="bullet">Bullet Points</option>
							<option value="simple">Simple / Explain Like I'm 5</option>
							<option value="tech">Deep Technical Analysis</option>
						</select>
					</div>
					<div>
						<label className="block text-sm font-bold text-stone-700 mb-2">Voice</label>
						<select className="w-full p-3 bg-stone-50 rounded-xl border-transparent focus:bg-white focus:border-ink">
							<option value="alloy">Alloy (Neutral)</option>
							<option value="echo">Echo (Male)</option>
							<option value="fable">Fable (British)</option>
							<option value="onyx">Onyx (Deep)</option>
							<option value="nova">Nova (Female)</option>
							<option value="shimmer">Shimmer (Clear)</option>
						</select>
					</div>
				</div>

				<button type="submit" disabled={loading} className="w-full bg-ink text-white py-4 rounded-xl font-bold text-lg hover:bg-stone-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
					{loading ? "Processing..." : "Generate Podcast"}
				</button>
			</form>
		</div>
	);
}
