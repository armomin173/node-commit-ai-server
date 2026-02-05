export const safeParseJSON = (text) => {
  try {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found");

    return JSON.parse(match[0]);
  } catch {
    return {
      type: "chore",
      scope: "",
      title: "update codebase",
      description: "Auto-generated fallback commit message"
    };
  }
};
