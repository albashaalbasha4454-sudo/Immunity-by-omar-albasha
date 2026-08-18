import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleGenerateImmunologyChat,
  handleThinkingImmunologyAnalysis,
  handleFastLookup,
  handleAnalyzeMedicalImage,
  handleGenerateMedicalImage,
  handleEditMedicalImage,
  handleGenerateClinicalCase
} from './server/geminiService.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// API Routes
app.post('/api/gemini/chat', async (req: Request, res: Response) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const result = await handleGenerateImmunologyChat(prompt, history || []);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to generate response' });
  }
});

app.post('/api/gemini/thinking-analysis', async (req: Request, res: Response) => {
  try {
    const { prompt, contextSlide } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const result = await handleThinkingImmunologyAnalysis(prompt, contextSlide);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini thinking analysis error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to perform deep reasoning analysis' });
  }
});

app.post('/api/gemini/fast-lookup', async (req: Request, res: Response) => {
  try {
    const { term } = req.body;
    if (!term) {
      return res.status(400).json({ error: 'Term is required' });
    }
    const result = await handleFastLookup(term);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini fast lookup error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to lookup term' });
  }
});

app.post('/api/gemini/analyze-image', async (req: Request, res: Response) => {
  try {
    const { imageBase64, mimeType, prompt } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'Image data is required' });
    }
    const result = await handleAnalyzeMedicalImage(imageBase64, mimeType, prompt);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini image analysis error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to analyze image' });
  }
});

app.post('/api/gemini/generate-medical-image', async (req: Request, res: Response) => {
  try {
    const { prompt, aspectRatio, imageSize } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const result = await handleGenerateMedicalImage(prompt, aspectRatio, imageSize);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini image generation error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to generate medical illustration' });
  }
});

app.post('/api/gemini/edit-medical-image', async (req: Request, res: Response) => {
  try {
    const { imageBase64, mimeType, editPrompt, aspectRatio } = req.body;
    if (!imageBase64 || !editPrompt) {
      return res.status(400).json({ error: 'Image and edit instructions are required' });
    }
    const result = await handleEditMedicalImage(imageBase64, mimeType, editPrompt, aspectRatio);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini image edit error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to edit medical illustration' });
  }
});

app.post('/api/gemini/clinical-case', async (req: Request, res: Response) => {
  try {
    const { topic } = req.body;
    const result = await handleGenerateClinicalCase(topic);
    return res.json(result);
  } catch (error: any) {
    console.error('Gemini clinical case error:', error);
    return res.status(500).json({ error: error?.message || 'Failed to generate clinical case' });
  }
});

// Serve static assets in production
const distPath = path.resolve(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*', (req: Request, res: Response) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on port ${PORT}`);
});

