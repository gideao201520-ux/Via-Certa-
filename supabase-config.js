const SUPABASE_URL = 'https://kvhksuqyjjufncgfjpxd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_5FePpcwCjEhjW5ZauEvPSw_DbGkUePa';

// Espera o carregamento e cria o cliente
function initSupabase() {
  if (window.supabase && window.supabase.createClient) {
    const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    window.supabaseClient = client;
    window.supabase = client; // força sobrescrever
    console.log('Supabase client criado com sucesso');
  } else {
    console.error('Biblioteca Supabase não carregou');
  }
}

// Executa quando a página terminar de carregar
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSupabase);
} else {
  initSupabase();
}

// Funções auxiliares
function getStatusLabel(status) {
  const labels = {
    pending: 'Aguardando início',
    going_to_pickup: 'A caminho da coleta',
    arrived_pickup: 'Chegou na coleta',
    picked_up: 'Pedido coletado',
    in_transit: 'A caminho da entrega',
    arrived_delivery: 'Chegou no destino',
    delivered: 'Entregue',
    cancelled: 'Cancelado'
  };
  return labels[status] || status;
}

function getStatusColor(status) {
  const colors = {
    pending: '#6b7280',
    going_to_pickup: '#3b82f6',
    arrived_pickup: '#8b5cf6',
    picked_up: '#f59e0b',
    in_transit: '#06b6d4',
    arrived_delivery: '#10b981',
    delivered: '#22c55e',
    cancelled: '#ef4444'
  };
  return colors[status] || '#6b7280';
}

function generateTrackingCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'ENT-';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

window.getStatusLabel = getStatusLabel;
window.getStatusColor = getStatusColor;
window.generateTrackingCode = generateTrackingCode;