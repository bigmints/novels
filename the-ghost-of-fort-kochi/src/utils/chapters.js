// Uses Vite's import.meta.glob to dynamically fetch markdown files
const mdFiles = import.meta.glob('../../chapters/*.md', { query: '?raw', import: 'default', eager: true });

// Parse filenames to friendly list
export const getChapterList = () => {
  const chapters = [];
  
  for (const path in mdFiles) {
    const filename = path.replace('../../chapters/', '').replace('.md', '');
    const content = mdFiles[path];
    
    // Extract title from first # heading or fallback
    const titleMatch = content.match(/^#\s+(.+)$/m);
    let title = titleMatch ? titleMatch[1] : filename;
    if (!titleMatch) {
      if (filename.startsWith('chapter_')) {
        const num = parseInt(filename.split('_')[1], 10);
        title = `Chapter ${num}`;
      } else if (filename === '00_Title') {
        title = 'Title Page';
      }
    }
    
    // Extract summary (first non-heading, non-empty paragraph)
    const lines = content.split('\n');
    let summary = '';
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#') && !trimmed.startsWith('![')) {
        summary = trimmed.length > 150 ? trimmed.substring(0, 150) + '...' : trimmed;
        break;
      }
    }

    chapters.push({
      id: filename,
      path,
      title,
      summary,
      // For sorting
      order: filename === '00_Title' ? 0 : parseInt(filename.replace(/\D/g, ''), 10) || 999
    });
  }
  
  return chapters.sort((a, b) => a.order - b.order);
};

export const getChapterContent = async (id) => {
  const path = `../../chapters/${id}.md`;
  if (mdFiles[path]) {
    return mdFiles[path];
  }
  throw new Error('Chapter not found');
};

export const getAdjacentChapters = (currentId) => {
  const list = getChapterList();
  const currentIndex = list.findIndex(c => c.id === currentId);
  
  return {
    prev: currentIndex > 0 ? list[currentIndex - 1] : null,
    next: currentIndex < list.length - 1 ? list[currentIndex + 1] : null
  };
};
