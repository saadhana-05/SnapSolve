export function streamFromBackend(
  onToken: (token: string) => void,
  onComplete: () => void
) {
  const source = new EventSource("http://localhost:8000/stream-code");

  source.onmessage = (event) => {
    onToken(event.data);
  };

  source.onerror = () => {
    source.close();
    onComplete();
  };
}
