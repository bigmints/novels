import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { getChapterContent, getAdjacentChapters } from '../utils/chapters';
import { ArrowLeft, ArrowRight, Home } from 'lucide-react';

export default function Chapter() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [adjacent, setAdjacent] = useState({ prev: null, next: null });

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    getChapterContent(id)
      .then(text => {
        setContent(text);
        setAdjacent(getAdjacentChapters(id));
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        navigate('/');
      });
  }, [id, navigate]);

  if (loading) {
    return <div className="animate-fade-in" style={{textAlign: 'center', marginTop: '4rem'}}>Loading...</div>;
  }

  // Remove first line if it's the title (so we don't duplicate H1 styles strictly)
  // Actually react-markdown handles it fine. Let's just render it!

  return (
    <div className="animate-fade-in chapter-reader">
      <ReactMarkdown>{content}</ReactMarkdown>

      <div className="chapter-nav">
        {adjacent.prev ? (
          <Link to={`/chapter/${adjacent.prev.id}`} className="nav-button">
            <ArrowLeft size={18} /> Previous
          </Link>
        ) : (
          <div /> // Spacer
        )}

        <Link to="/" className="nav-button" style={{ background: 'transparent', borderColor: 'transparent'}}>
          <Home size={18} /> TOC
        </Link>

        {adjacent.next ? (
          <Link to={`/chapter/${adjacent.next.id}`} className="nav-button">
            Next <ArrowRight size={18} />
          </Link>
        ) : (
          <div /> // Spacer
        )}
      </div>
    </div>
  );
}
