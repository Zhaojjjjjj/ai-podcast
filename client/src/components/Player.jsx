import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, X } from "lucide-react";
import { usePlayerStore } from "../store/playerStore";

export default function Player() {
	const { currentPodcast, isPlaying, pause, resume, closePlayer } = usePlayerStore();
	const audioRef = useRef(null);
	const [progress, setProgress] = useState(0);
	const [duration, setDuration] = useState(0);

	useEffect(() => {
		if (currentPodcast && audioRef.current) {
			audioRef.current.src = `http://localhost:3000${currentPodcast.audioUrl}`;
			if (isPlaying) audioRef.current.play();
		}
	}, [currentPodcast]);

	useEffect(() => {
		if (isPlaying) {
			audioRef.current?.play();
		} else {
			audioRef.current?.pause();
		}
	}, [isPlaying]);

	const handleTimeUpdate = () => {
		if (audioRef.current) {
			setProgress(audioRef.current.currentTime);
			setDuration(audioRef.current.duration || 0);
		}
	};

	const formatTime = (time) => {
		if (!time) return "0:00";
		const mins = Math.floor(time / 60);
		const secs = Math.floor(time % 60);
		return `${mins}:${secs.toString().padStart(2, "0")}`;
	};

	const togglePlay = () => {
		if (isPlaying) pause();
		else resume();
	};

	const handleSeek = (e) => {
		const time = Number(e.target.value);
		if (audioRef.current) {
			audioRef.current.currentTime = time;
			setProgress(time);
		}
	};

	if (!currentPodcast) return null;

	return (
		<div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 shadow-2xl z-50">
			<audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onEnded={() => pause()} />

			<div className="max-w-screen-xl mx-auto flex items-center justify-between gap-4">
				{/* Info */}
				<div className="flex-1 min-w-0">
					<h3 className="font-bold truncate">{currentPodcast.title}</h3>
					<p className="text-sm text-stone-500 truncate">{currentPodcast.sourceUrl}</p>
				</div>

				{/* Controls */}
				<div className="flex flex-col items-center gap-2 flex-1">
					<div className="flex items-center gap-4">
						<button className="text-stone-500 hover:text-ink" onClick={() => (audioRef.current.currentTime -= 15)}>
							<SkipBack size={20} />
						</button>

						<button onClick={togglePlay} className="w-12 h-12 bg-ink text-white rounded-full flex items-center justify-center hover:bg-stone-800 transition">
							{isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" className="ml-1" />}
						</button>

						<button className="text-stone-500 hover:text-ink" onClick={() => (audioRef.current.currentTime += 15)}>
							<SkipForward size={20} />
						</button>
					</div>

					<div className="w-full flex items-center gap-2 text-xs text-stone-500 font-mono">
						<span>{formatTime(progress)}</span>
						<input type="range" min="0" max={duration || 100} value={progress} onChange={handleSeek} className="flex-1 h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-ink [&::-webkit-slider-thumb]:rounded-full" />
						<span>{formatTime(duration)}</span>
					</div>
				</div>

				{/* Extra */}
				<div className="flex-1 flex justify-end items-center gap-4">
					<button className="text-stone-400 hover:text-ink" onClick={closePlayer}>
						<X size={20} />
					</button>
				</div>
			</div>
		</div>
	);
}
