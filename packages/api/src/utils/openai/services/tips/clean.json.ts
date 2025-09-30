export function cleanJsonResponse(content: string): string {
    // Remove markdown code block markers and extra whitespace
    let cleaned = content.trim();

    // Remove ```json at the start
    if (cleaned.startsWith('```json')) {
        cleaned = cleaned.slice(7);
    } else if (cleaned.startsWith('```')) {
        cleaned = cleaned.slice(3);
    }

    // Remove ``` at the end
    if (cleaned.endsWith('```')) {
        cleaned = cleaned.slice(0, -3);
    }

    // Trim again after removing markers
    return cleaned.trim();
}
