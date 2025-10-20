import { promises as fs } from 'fs';
import path from 'path';

export async function getAllSnippets() {
  const snippetsDirectory = path.join(process.cwd(), 'data/snippets');
  const filenames = await fs.readdir(snippetsDirectory);
  
  const snippets = await Promise.all(
    filenames.map(async (filename) => {
      const filePath = path.join(snippetsDirectory, filename);
      const fileContents = await fs.readFile(filePath, 'utf8');
      return JSON.parse(fileContents);
    })
  );
  
  return snippets.sort((a, b) => b.views - a.views);
}

export async function getSnippetById(id) {
  const filePath = path.join(process.cwd(), 'data/snippets', `${id}.json`);
  const fileContents = await fs.readFile(filePath, 'utf8');
  return JSON.parse(fileContents);
}

export function getSnippetsByCategory(snippets, category) {
  return snippets.filter(snippet => snippet.category === category);
}

export function searchSnippets(snippets, query) {
  const lowerQuery = query.toLowerCase();
  return snippets.filter(snippet => 
    snippet.title.toLowerCase().includes(lowerQuery) ||
    snippet.description.toLowerCase().includes(lowerQuery) ||
    snippet.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}
