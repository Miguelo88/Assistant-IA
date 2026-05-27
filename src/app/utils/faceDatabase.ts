// Simulated face database with embeddings
export interface Person {
  id: number;
  name: string;
  email?: string;
  department?: string;
  photo: string;
  embeddings: number[];
  registeredDate: string;
}

// Calculate cosine similarity between two embeddings
export function cosineSimilarity(embedding1: number[], embedding2: number[]): number {
  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  for (let i = 0; i < embedding1.length; i++) {
    dotProduct += embedding1[i] * embedding2[i];
    norm1 += embedding1[i] * embedding1[i];
    norm2 += embedding2[i] * embedding2[i];
  }

  return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
}

// Find matching person in database
export function findMatchingPerson(
  embedding: number[],
  threshold: number = 0.6
): { person: Person; similarity: number } | null {
  let bestMatch: { person: Person; similarity: number } | null = null;
  let highestSimilarity = 0;

  for (const person of mockDatabase) {
    const similarity = cosineSimilarity(embedding, person.embeddings);

    if (similarity > highestSimilarity && similarity >= threshold) {
      highestSimilarity = similarity;
      bestMatch = { person, similarity };
    }
  }

  return bestMatch;
}

// Generate random but consistent embeddings for a person
function generateEmbeddings(seed: number): number[] {
  const embeddings: number[] = [];
  for (let i = 0; i < 128; i++) {
    // Use seed to generate consistent but random-looking values
    const value = Math.sin(seed * i * 0.1) * 0.5 + Math.cos(seed * i * 0.05) * 0.3;
    embeddings.push(value);
  }
  return embeddings;
}

// Mock database of registered persons
export const mockDatabase: Person[] = [
  {
    id: 1,
    name: 'Marie Dupont',
    email: 'marie.dupont@company.com',
    department: 'Engineering',
    photo: '/api/placeholder/150/150',
    embeddings: generateEmbeddings(101),
    registeredDate: '2025-01-15',
  },
  {
    id: 2,
    name: 'Jean Martin',
    email: 'jean.martin@company.com',
    department: 'Sales',
    photo: '/api/placeholder/150/150',
    embeddings: generateEmbeddings(102),
    registeredDate: '2025-02-20',
  },
  {
    id: 3,
    name: 'Sophie Bernard',
    email: 'sophie.bernard@company.com',
    department: 'Marketing',
    photo: '/api/placeholder/150/150',
    embeddings: generateEmbeddings(103),
    registeredDate: '2025-03-10',
  },
  {
    id: 4,
    name: 'Luc Moreau',
    email: 'luc.moreau@company.com',
    department: 'Engineering',
    photo: '/api/placeholder/150/150',
    embeddings: generateEmbeddings(104),
    registeredDate: '2025-01-28',
  },
  {
    id: 5,
    name: 'Alice Petit',
    email: 'alice.petit@company.com',
    department: 'HR',
    photo: '/api/placeholder/150/150',
    embeddings: generateEmbeddings(105),
    registeredDate: '2025-04-05',
  },
];
