import { NewRequestFlow } from "@/components/views/new-request/new-request-flow";
import {
  getCurrentUser,
  getInterpretedRequest,
  getNewRequestScenario,
} from "@/controllers";

export default async function NewRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string; voice?: string }>;
}) {
  const [{ message, voice }, scenario, interpreted, user] = await Promise.all([
    searchParams,
    getNewRequestScenario(),
    getInterpretedRequest(),
    getCurrentUser(),
  ]);

  return (
    <NewRequestFlow
      initialMessage={message?.trim() || undefined}
      startVoice={voice === "1"}
      firstName={user.firstName}
      scenario={scenario}
      interpreted={interpreted}
    />
  );
}
