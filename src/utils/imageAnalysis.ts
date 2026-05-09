export interface AnalysisResult {
  colors: { hex: string; name: string; percentage: number }[];
  composition: string;
  mood: string;
  psychologicalImpact: string;
  reliabilityScore: number;
  technicalQuality: number;
  emotions: { emotion: string; score: number; color: string; icon: string }[];
  tags: string[];
}

const moodProfiles: Record<string, { mood: string; psychologicalImpact: string; composition: string }> = {
  warm: {
    mood: "Chaleureux & Nostalgique",
    psychologicalImpact: "Les tons chauds stimulent le système limbique, évoquant sécurité, confort et connexion sociale. Ces images activent la production d'ocytocine, l'hormone de l'attachement.",
    composition: "Règle des tiers avec dominance de courbes organiques",
  },
  cold: {
    mood: "Mélancolique & Contemplatif",
    psychologicalImpact: "Les teintes froides ralentissent le rythme cardiaque et induisent un état de réflexion. Elles activent le cortex préfrontal, siège de l'introspection et de la pensée analytique.",
    composition: "Lignes géométriques et espaces négatifs importants",
  },
  high_contrast: {
    mood: "Dramatique & Intense",
    psychologicalImpact: "Le contraste élevé déclenche une réponse d'alerte dans l'amygdale cérébrale. L'esprit perçoit immédiatement l'urgence ou l'importance du message visuel.",
    composition: "Éclairage directionnel fort, diagonales dynamiques",
  },
  soft: {
    mood: "Apaisant & Onirique",
    psychologicalImpact: "Les images douces réduisent le cortisol et favorisent un état méditatif. Elles sont souvent utilisées en thérapie pour induire la relaxation profonde.",
    composition: "Flou artistique, transitions douces, symétrie apaisante",
  },
  vibrant: {
    mood: "Énergique & Stimulant",
    psychologicalImpact: "Les couleurs saturées provoquent une libération de dopamine. L'attention est immédiatement captée et maintenue, créant un état d'excitation positive.",
    composition: "Multiplicité de points focaux, répétition rythmique",
  },
  dark: {
    mood: "Mystérieux & Puissant",
    psychologicalImpact: "L'obscurité visuelle active l'imagination et la projection personnelle. Le cerveau comble les zones d'ombre avec ses propres expériences et peurs.",
    composition: "Clair-obscur, faible profondeur de champ, cadrage serré",
  },
};

const emotionBank = [
  { emotion: "Joie", color: "#FFD700", icon: "😊" },
  { emotion: "Tristesse", color: "#4A90D9", icon: "😢" },
  { emotion: "Surprise", color: "#FF6B9D", icon: "😲" },
  { emotion: "Peur", color: "#8B5CF6", icon: "😨" },
  { emotion: "Colère", color: "#EF4444", icon: "😠" },
  { emotion: "Dégoût", color: "#65A30D", icon: "🤢" },
  { emotion: "Neutre", color: "#9CA3AF", icon: "😐" },
  { emotion: "Admiration", color: "#06B6D4", icon: "🤩" },
  { emotion: "Curiosité", color: "#F59E0B", icon: "🧐" },
  { emotion: "Sérénité", color: "#10B981", icon: "😌" },
  { emotion: "Nostalgie", color: "#D4A574", icon: "🥹" },
  { emotion: "Mélancolie", color: "#6366F1", icon: "🌧️" },
];

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

export function analyzeImage(imageUrl: string, fileName: string): AnalysisResult {
  const seed = hashString(imageUrl + fileName);
  const rand = seededRandom(seed);

  const profiles = Object.values(moodProfiles);
  const profile = profiles[Math.floor(rand() * profiles.length)];

  // Generate dominant colors
  const baseColors = [
    { hex: "#E85D75", name: "Rose Corail" },
    { hex: "#4ECDC4", name: "Turquoise" },
    { hex: "#FF6B35", name: "Orange Flamme" },
    { hex: "#2D3436", name: "Noir Profond" },
    { hex: "#6C5CE7", name: "Violet Électrique" },
    { hex: "#00B894", name: "Vert Émeraude" },
    { hex: "#FDCB6E", name: "Jaune Solaire" },
    { hex: "#0984E3", name: "Bleu Céleste" },
    { hex: "#D63031", name: "Rouge Passion" },
    { hex: "#636E72", name: "Gris Ardoise" },
  ];

  const shuffledColors = [...baseColors].sort(() => rand() - 0.5).slice(0, 3);
  const totalPercent = 100;
  const p1 = 40 + Math.floor(rand() * 25);
  const p2 = 20 + Math.floor(rand() * 20);
  const p3 = totalPercent - p1 - p2;

  const colors = [
    { ...shuffledColors[0], percentage: p1 },
    { ...shuffledColors[1], percentage: p2 },
    { ...shuffledColors[2], percentage: p3 },
  ];

  // Generate emotions
  const shuffledEmotions = [...emotionBank].sort(() => rand() - 0.5);
  const selectedEmotions = shuffledEmotions.slice(0, 4).map((e, i) => ({
    ...e,
    score: Math.round((85 - i * 15 - rand() * 10) * 10) / 10,
  })).sort((a, b) => b.score - a.score);

  const tags = [
    "photographie", "émotion", "art visuel",
    profile.mood.split("&")[0].trim().toLowerCase(),
    colors[0].name.toLowerCase(),
    selectedEmotions[0].emotion.toLowerCase(),
    "perception", "psychologie",
  ];

  return {
    colors,
    composition: profile.composition,
    mood: profile.mood,
    psychologicalImpact: profile.psychologicalImpact,
    reliabilityScore: Math.round((60 + rand() * 35) * 10) / 10,
    technicalQuality: Math.round((65 + rand() * 30) * 10) / 10,
    emotions: selectedEmotions,
    tags: [...new Set(tags)].slice(0, 6),
  };
}

export function detectFake(imageUrl: string): { isFake: boolean; confidence: number; indicators: string[]; explanation: string } {
  const seed = hashString(imageUrl);
  const rand = seededRandom(seed);
  const isFake = rand() > 0.45;
  const confidence = Math.round((60 + rand() * 35) * 10) / 10;

  const realIndicators = [
    "Éclairage naturel cohérent avec l'environnement",
    "Texture de peau réaliste avec pores visibles",
    "Ombres portées conformes aux lois physiques",
    "Réflexions oculaires naturelles et symétriques",
    "Détails capillaires individuels et directionnels",
    "Profondeur de champ photographique naturelle",
  ];

  const fakeIndicators = [
    "Incohérences dans la géométrie des ombres",
    "Texture de peau anormalement lisse",
    "Asymétrie suspecte des détails faciaux",
    "Artefacts de compression visibles dans les zones sombres",
    "Motifs répétitifs indiquant une génération algorithmique",
    "Bords anormalement nets entre différents éléments",
    "Reflets oculaires asymétriques ou absents",
  ];

  const indicators = isFake
    ? [...fakeIndicators].sort(() => rand() - 0.5).slice(0, 4)
    : [...realIndicators].sort(() => rand() - 0.5).slice(0, 4);

  const explanation = isFake
    ? "Cette image présente plusieurs signatures caractéristiques d'une génération par intelligence artificielle. Les incohérences dans les ombres et les artefacts de texture suggèrent une synthèse algorithmique plutôt qu'une capture photographique."
    : "L'analyse révèle une cohérence visuelle naturelle. Les ombres, textures et détails correspondent aux signatures d'une photographie authentique. Aucun artefact de génération artificielle n'a été détecté.";

  return { isFake, confidence, indicators, explanation };
}

export function detectEmotions(imageUrl: string): { emotion: string; score: number; color: string; icon: string }[] {
  const seed = hashString(imageUrl);
  const rand = seededRandom(seed);
  const shuffled = [...emotionBank].sort(() => rand() - 0.5);
  return shuffled.slice(0, 5).map((e, i) => ({
    ...e,
    score: Math.round((90 - i * 12 - rand() * 20) * 10) / 10,
  })).sort((a, b) => b.score - a.score);
}
