export interface RegistrationInput {
  type: "benevolat" | "adhesion";
  fullName: string;
  email: string;
  phone: string;
  city: string;
  profession: string;
  domain: string;
  availability?: string;
  motivation: string;
}

export async function saveRegistration(input: RegistrationInput) {
  const response = await fetch("/api/membership", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const result = (await response.json().catch(() => null)) as { error?: string } | null;
  if (!response.ok) throw new Error(result?.error ?? "L'enregistrement a échoué. Réessayez.");
}
