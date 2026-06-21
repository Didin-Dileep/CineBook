import { Router } from 'express';

const router = Router();

const books = [
  { id: 1, title: 'The Last Review', author: 'Ava Stone', language: 'English', genre: 'Fiction', rating: 4.7 },
  { id: 2, title: 'Orma', author: 'Nivedita', language: 'Malayalam', genre: 'Memoir', rating: 4.5 }
];

router.get('/', (_req, res) => res.json({ data: books }));
router.get('/:id', (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json({ data: book });
});
router.post('/', (_req, res) => res.status(201).json({ message: 'Book created' }));

export default router;
