export type ProviderAlert = {
  provider: string;
  type: "billing" | "auth" | "rate_limit" | "unknown";
  severity: "warning" | "error";
  title: string;
  message: string;
  recommendedAction: string;
};

export function detectProviderAlert(input: string, provider = "AI Provider"): ProviderAlert | null {
  const text = input.toLowerCase();

  if (text.includes("billing") || text.includes("insufficient balance") || text.includes("out of credits") || text.includes("sem saldo") || text.includes("credito insuficiente")) {
    return {
      provider,
      type: "billing",
      severity: "error",
      title: "Provider sem saldo ou credito",
      message: "O provider retornou erro de billing/saldo insuficiente.",
      recommendedAction: "Recarregar creditos ou trocar a chave/provider configurado.",
    };
  }

  if (text.includes("unauthorized") || text.includes("invalid api key") || text.includes("authentication failed")) {
    return {
      provider,
      type: "auth",
      severity: "error",
      title: "Credencial de provider invalida",
      message: "O provider recusou autenticacao.",
      recommendedAction: "Validar a chave ativa no arquivo seguro de ambiente.",
    };
  }

  if (text.includes("rate limit") || text.includes("too many requests") || text.includes("quota exceeded")) {
    return {
      provider,
      type: "rate_limit",
      severity: "warning",
      title: "Limite de uso atingido",
      message: "O provider limitou temporariamente as requisicoes.",
      recommendedAction: "Aguardar janela de reset ou ajustar modelo/provider.",
    };
  }

  return null;
}
