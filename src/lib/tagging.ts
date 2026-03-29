// Simple keyword-based tagging
const TAG_RULES: Record<string, string[]> = {
  conflict: ["war", "attack", "military", "bomb", "missile", "battlefield", "troops", "conflict", "strike", "killed"],
  politics: ["election", "vote", "parliament", "minister", "government", "political", "congress", "senate", "policy"],
  business: ["stock", "market", "economy", "trade", "investment", "revenue", "profit", "startup", "funding", "ipo"],
  technology: ["ai", "software", "app", "tech", "google", "apple", "microsoft", "robot", "digital", "cyber"],
  sports: ["cricket", "football", "tennis", "match", "score", "tournament", "champion", "medal", "league", "goal"],
  health: ["covid", "health", "hospital", "disease", "vaccine", "medical", "doctor", "patient", "virus", "drug"],
  science: ["space", "nasa", "research", "discovery", "climate", "planet", "study", "scientist", "experiment"],
  entertainment: ["movie", "film", "bollywood", "hollywood", "actor", "music", "celebrity", "award", "concert"],
};

export function assignTags(text: string): string[] {
  const lower = text.toLowerCase();
  const tags: string[] = [];

  for (const [tag, keywords] of Object.entries(TAG_RULES)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      tags.push(tag);
    }
  }

  return tags;
}
