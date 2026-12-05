// Configuração pública do Supabase e Paddle para o site LipeX Interactive.
// Publishable/client-side tokens são próprios para uso no frontend.
// NUNCA coloque service_role, API keys secretas, webhook secrets ou tokens do Mercado Pago aqui.
window.LIPEX_CONFIG = {
  SUPABASE_URL: "https://narcpzwhkrmegaxxovls.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_rJlH3EpCeGmmfuuE6TT4wQ_nEZPnAxG",

  // Paddle Sandbox: client-side token público, usado somente pelo Paddle.js.
  PADDLE_SANDBOX_CLIENT_TOKEN: "test_704d5c3415493dafd10b8c9fa90",

  // Paddle PRODUÇÃO: client-side token público (começa com "live_"), do painel LIVE do Paddle.
  // Vazio = venda real em USD desligada.
  PADDLE_PRODUCTION_CLIENT_TOKEN: "",

  // "sandbox": USD abre o Paddle de teste (create-checkout-paddle).
  // "disabled": site só em BRL (seletor de moeda oculto).
  // "production": USD abre o Paddle real (create-checkout-paddle-prod); exige o token live_ acima.
  // BRL sempre usa o Mercado Pago de produção.
  PADDLE_CHECKOUT_MODE: "disabled",

  // Mantido apenas como compatibilidade com builds anteriores.
  STRIPE_CHECKOUT_MODE: "disabled"
};
