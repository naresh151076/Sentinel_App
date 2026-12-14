import { NewRequestFlow } from "@/components/views/new-request/new-request-flow";
import { getInterpretedRequest, getNewRequestScenario } from "@/controllers";

export default async function NewRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; voice?: string }>;
}) {
  const [{ message, voice }, scenario, interpreted] = await Promise.all([
    searchParams,
    getNewRequestScenario(),
    getInterpretedRequest(),
  ]);

  return (
    <NewRequestFlow
      initialMessage={message?.trim() || undefined}
      startVoice={voice === "1"}
      scenario={scenario}
      interpreted={interpreted}
    />
  );
}
