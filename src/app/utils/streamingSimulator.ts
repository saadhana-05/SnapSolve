// Simulates streaming token-by-token response
export async function* simulateStreamingResponse(
  fullCode: string,
  delayMs: number = 30,
) {
  const tokens = fullCode.split("");

  for (const token of tokens) {
    await new Promise((resolve) =>
      setTimeout(resolve, delayMs),
    );
    yield token;
  }
}

// Helper to simulate API streaming
export async function streamGeneratedSolution(
  onToken: (token: string) => void,
  onComplete: () => void,
): Promise<void> {
  // Example solution - you'll replace this with actual API call
  const exampleSolution = `def twoSum(nums, target):
    """
    AI Generated Solution using HashMap approach
    Time Complexity: O(n)
    Space Complexity: O(n)
    """
    seen = {}
    
    for i, num in enumerate(nums):
        complement = target - num
        
        if complement in seen:
            return [seen[complement], i]
        
        seen[num] = i
    
    return []

# Example usage:
# nums = [2, 7, 11, 15]
# target = 9
# result = twoSum(nums, target)
# Output: [0, 1]`;

  try {
    // In production, this would be:
    // const response = await fetch('/api/generate-solution', { method: 'POST', ... });
    // const reader = response.body.getReader();
    // ... process stream

    const stream = simulateStreamingResponse(
      exampleSolution,
      30,
    );

    for await (const token of stream) {
      onToken(token);
    }

    onComplete();
  } catch (error) {
    console.error("Streaming error:", error);
    onComplete();
  }
}