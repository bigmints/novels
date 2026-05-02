import { BookOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getChapterList } from "../utils/chapters";

export default function Home() {
	const [chapters, setChapters] = useState([]);

	useEffect(() => {
		setChapters(getChapterList());
	}, []);

	return (
		<div className="home-container animate-fade-in">
			<section className="hero-section">
				<div className="hero-image-wrapper">
					<img
						src="/cover_image.png"
						alt="The Ghost of Fort Kochi Cover"
						className="hero-cover-image"
					/>
					<div className="hero-overlay"></div>
				</div>
				<div className="hero-content">
					<h1 className="hero-title">The Ghost of Fort Kochi</h1>
					<p className="hero-subtitle">A digital reading experience.</p>
				</div>
			</section>

			<div className="chapters-grid">
				{chapters.map((chapter) => (
					<Link
						to={`/chapter/${chapter.id}`}
						key={chapter.id}
						className="chapter-card"
					>
						<div className="chapter-info">
							<h3 className="chapter-title">{chapter.title}</h3>
							{chapter.summary && (
								<p className="chapter-summary">{chapter.summary}</p>
							)}
						</div>
						<div className="chapter-action">
							<span className="read-now-text">Read</span>
							<BookOpen size={20} className="action-icon" />
						</div>
					</Link>
				))}
			</div>
		</div>
	);
}
