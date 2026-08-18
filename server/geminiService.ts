import { GoogleGenAI, ThinkingLevel } from '@google/genai';

let aiInstance: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiInstance) {
    aiInstance = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

const SYSTEM_INSTRUCTION = `You are the Lead Expert Immunology Academic & Clinical Professor for Dr. Rana Habib's course on "Adaptive Immunity & Cell-Mediated Immune Responses" at IUST (International University for Science & Technology).

Your purpose is to provide deep, authoritative, highly structured, precise, and high-yield medical immunology explanations based on the 53-slide lecture curriculum.

Core Lecture Knowledge Base:
1. Adaptive Immunity: Specific, diverse, possesses immunologic memory, self/non-self recognition, self-limiting (homeostatic return to basal state to conserve energy).
2. Two Arms: Humoral (B cells, soluble antibodies, extracellular microbes) vs Cell-Mediated (T cells, CD4+ Th & CD8+ CTL, intracellular & recruited extracellular microbes).
3. Maturation: Both B/T originate in Bone Marrow; B cells mature in Bone Marrow, T cells in Thymus. Central tolerance eliminates self-reactive clones.
4. Antigen Receptors: BCR recognizes proteins, polysaccharides, lipids, nucleic acids, small chemicals (conformational & linear epitopes). TCR recognizes strictly peptide fragments bound to MHC molecules.
5. MHC Class I vs II:
   - MHC I: All nucleated cells; alpha chain (alpha1, alpha2, alpha3) + beta2-microglobulin. Endogenous/cytosolic antigens -> Proteasome -> TAP transporter -> ER -> CD8+ CTLs.
   - MHC II: Professional APCs (Dendritic cells, Macrophages, B cells); alpha1/alpha2 + beta1/beta2 heterodimer. Exogenous antigens -> Endocytosis -> Endosome/Lysosome -> Invariant chain (Ii/CLIP) degraded -> HLA-DM loads peptide -> CD4+ Helper T cells.
6. 3-Signal Model of T Cell Activation:
   - Signal 1: TCR binding to peptide-MHC (CD3/zeta signal transduction).
   - Signal 2: Costimulation (B7-1/B7-2 on APC binding to CD28 on T cell). Without signal 2 -> Anergy/Tolerance or apoptosis.
   - Signal 3: Cytokine milieu (IL-12 -> Th1, IL-4 -> Th2, IL-1/IL-6/IL-23/TGF-beta -> Th17, autocrine IL-2 for clonal proliferation).
7. Cross-Presentation: Dendritic cells capture exogenous infected/tumor cell antigens and present them on MHC Class I to prime naive CD8+ T cells.
8. CTL Killing Mechanisms:
   - Perforin & Granzyme B (pore formation -> granzyme B activates caspases -> apoptosis).
   - Fas / FasL (CD95 / CD95L death receptor pathway -> caspase activation -> apoptosis).
9. CD4+ Helper T Subsets:
   - Th1: Induced by IL-12/IFN-gamma, TF: T-bet (STAT1/STAT4). Secretes IFN-gamma. Activates macrophages (ROS, NO, lysosomal enzymes, TNF, IL-1, B7 upregulation). Combats intracellular phagosomal pathogens.
   - Th2: Induced by IL-4, TF: GATA-3 (STAT6). Secretes IL-4, IL-5. B-cell switching to IgE/IgG, eosinophil activation, helminth defence, allergy.
   - Th17: Induced by IL-1, IL-6, IL-23, TGF-beta, TF: ROR-gamma-t (STAT3). Secretes IL-17. Neutrophil recruitment, inflammation, extracellular bacteria/fungi.
10. Intracellular Microbes Classification:
   - Phagosomal: Mycobacteria, Listeria, Legionella pneumophila, Cryptococcus neoformans, Leishmania, Trypanosoma cruzi.
   - Cytosolic escape: Listeria, cytosolic bacteria.
   - Nonphagocytic cells: All viruses, Rickettsiae, Plasmodium falciparum, Cryptosporidium parvum.
11. Synergy: In macrophages with trapped and escaping bacteria, CD4+ Th1 activates macrophage killing in phagosomes while CD8+ CTL lyses infected cells to destroy intracellular reservoirs.
12. Key Cytokines: IL-2 (T cell proliferation), IL-4 (IgE switch), IL-5 (Eosinophils), IFN-gamma (Macrophage activation, MHC upregulation), TGF-beta (T cell inhibition/Treg), IL-17 (Neutrophils), IL-12 (Th1 differentiation).

Format your answers with clear markdown headings, bullet points, concise high-yield summaries, and clinical pearls. Answer in English or Arabic if queried in Arabic.`;

export async function handleGenerateImmunologyChat(prompt: string, history: Array<{ role: 'user' | 'model'; text: string }> = []) {
  const ai = getAiClient();
  
  const contents = [
    ...history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    })),
    {
      role: 'user' as const,
      parts: [{ text: prompt }]
    }
  ];

  const response = await ai.models.generateContent({
    model: 'gemini-3.7-flash',
    contents: contents as any,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.4,
    },
  });

  return { text: response.text || 'No response generated.' };
}

export async function handleThinkingImmunologyAnalysis(prompt: string, contextSlide?: string) {
  const ai = getAiClient();
  
  const userPrompt = contextSlide
    ? `[Context: ${contextSlide}]\n\nPerform a rigorous, high-level immunological and pathophysiological analysis on this query:\n${prompt}`
    : `Perform a rigorous, high-level immunological and pathophysiological analysis on this query:\n${prompt}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: userPrompt,
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTION}\n\nProvide deep clinical and scientific reasoning with Step-by-Step Mechanistic breakdowns, Molecular checkpoints, Diagnostic traps, and High-Yield Board/Exam pearls.`,
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.HIGH,
      },
    },
  });

  return { text: response.text || 'No reasoning output available.' };
}

export async function handleFastLookup(term: string) {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-lite',
    contents: `Give a concise, ultra-clear 3-bullet high-yield summary for the immunology term or receptor: "${term}". Include (1) Core definition & Location, (2) Ligand / Interacting Partner & Signal, (3) High-yield Clinical / Lecture significance from Dr. Rana Habib's course. Return clear markdown in Arabic and English.`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.2,
    },
  });

  return { text: response.text || 'No fast lookup result.' };
}

export async function handleAnalyzeMedicalImage(imageBase64: string, mimeType: string, prompt?: string) {
  const ai = getAiClient();
  
  const defaultPrompt = prompt || 'Analyze this medical immunology slide / diagram / microscopic image. Identify cell types, receptors (MHC, TCR, CD markers), signals (Signal 1, 2, 3), cytokines, and pathological mechanisms according to Dr. Rana Habib\'s Adaptive Immunity syllabus.';

  const imagePart = {
    inlineData: {
      mimeType: mimeType || 'image/png',
      data: imageBase64,
    },
  };

  const textPart = {
    text: defaultPrompt,
  };

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: {
      parts: [imagePart, textPart],
    },
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTION}\n\nWhen analyzing images: dissect anatomical/cellular structures, pinpoint immunological synapse components, classify pathogen location (phagosomal vs cytosolic vs non-phagocytic), and extract core exam pearls.`,
    },
  });

  return { text: response.text || 'No analysis generated from image.' };
}

export async function handleGenerateMedicalImage(
  prompt: string,
  aspectRatio: '1:1' | '16:9' | '4:3' | '9:16' | '21:9' | '3:4' | '2:3' = '16:9',
  imageSize: '1K' | '2K' | '4K' = '2K'
) {
  const ai = getAiClient();

  const enhancedPrompt = `Scientific medical textbook illustration: ${prompt}. High resolution, clean vectors, sharp cellular membranes, clearly labeled immunological receptors (TCR, MHC-I, MHC-II, CD4, CD8, CD28, B7-1/B7-2, CD40/CD40L, Perforin/Granzyme pores), professional pharmaceutical journal quality, high contrast, clean background.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image',
    contents: {
      parts: [{ text: enhancedPrompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio,
        imageSize: imageSize,
      },
    },
  });

  let imageUrl = '';
  let caption = '';

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData?.data) {
      imageUrl = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
    } else if (part.text) {
      caption += part.text + ' ';
    }
  }

  if (!imageUrl) {
    throw new Error('Image generation did not return image data.');
  }

  return {
    imageUrl,
    caption: caption.trim() || 'Medical scientific illustration generated successfully.',
  };
}

export async function handleEditMedicalImage(
  imageBase64: string,
  mimeType: string,
  editPrompt: string,
  aspectRatio: '1:1' | '16:9' | '4:3' | '9:16' | '21:9' | '3:4' | '2:3' = '16:9'
) {
  const ai = getAiClient();

  const response = await ai.models.generateContent({
    model: 'gemini-3.1-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: imageBase64,
            mimeType: mimeType || 'image/png',
          },
        },
        {
          text: `Modify and annotate this immunological diagram: ${editPrompt}. Maintain high scientific accuracy, clear cellular labeling, and crisp medical illustration style.`,
        },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio,
      },
    },
  });

  let imageUrl = '';
  let caption = '';

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData?.data) {
      imageUrl = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
    } else if (part.text) {
      caption += part.text + ' ';
    }
  }

  if (!imageUrl) {
    throw new Error('Image editing did not return updated image data.');
  }

  return {
    imageUrl,
    caption: caption.trim() || 'Annotated medical diagram generated successfully.',
  };
}

export async function handleGenerateClinicalCase(topic?: string) {
  const ai = getAiClient();
  const prompt = `Generate 1 advanced USMLE/Board-level clinical vignette MCQ case based specifically on Dr. Rana Habib's lecture: "${topic || 'Cell-Mediated Adaptive Immunity'}".
Return the response strictly as valid JSON with no markdown formatting around it, matching this JSON schema:
{
  "title": "Clinical Case Title",
  "patientVignette": "A 34-year-old patient presents with...",
  "question": "Which of the following immune mechanisms explains...",
  "options": [
    {"id": "A", "text": "Option A"},
    {"id": "B", "text": "Option B"},
    {"id": "C", "text": "Option C"},
    {"id": "D", "text": "Option D"}
  ],
  "correctAnswer": "A",
  "explanation": "Step-by-step pathophysiological rationale...",
  "lectureSlideRef": "Slide 44: Th1 Macrophage Activation",
  "highYieldPearl": "Clinical takeaway pearl..."
}`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.7-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.3,
    },
  });

  try {
    return JSON.parse(response.text || '{}');
  } catch (err) {
    return {
      title: "Clinical Case in Cell-Mediated Immunity",
      patientVignette: "A 42-year-old male presents with persistent cough, night sweats, and weight loss. Sputum reveals acid-fast bacilli (Mycobacterium tuberculosis). Biopsy of a pulmonary nodule reveals caseating granulomas.",
      question: "Which cytokine secreted by CD4+ T helper 1 (Th1) cells is most essential for stimulating the microbicidal activity of alveolar macrophages to contain this pathogen?",
      options: [
        { "id": "A", "text": "Interferon-gamma (IFN-γ)" },
        { "id": "B", "text": "Interleukin-4 (IL-4)" },
        { "id": "C", "text": "Interleukin-5 (IL-5)" },
        { "id": "D", "text": "Transforming Growth Factor-beta (TGF-β)" }
      ],
      correctAnswer: "A",
      explanation: "IFN-γ secreted by CD4+ Th1 cells binds to macrophage IFN-γ receptors, inducing synthesis of reactive oxygen species (ROS), nitric oxide (NO), and lysosomal enzymes to destroy phagocytosed Mycobacteria.",
      lectureSlideRef: "Slides 43-46: Th1 activation of macrophages",
      highYieldPearl: "Th1 cells produce IFN-γ, which is the principal macrophage-activating factor essential for immunity against intracellular pathogens in phagolysosomes."
    };
  }
}
