export const buildPrompt = (diff) => {
  return `
You are a senior software engineer.

Analyze the git diff and generate a Conventional Commit.

Rules:
- Title <= 50 chars
- Imperative tense
- Return ONLY valid JSON
- No markdown

Format:
{
  "type": "feat|fix|refactor|docs|test|chore",
  "scope": "optional scope",
  "title": "short title",
  "description": "detailed explanation"
}

Git diff:
${diff}
`;
};
