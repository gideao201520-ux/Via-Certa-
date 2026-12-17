// =====================================================
// CONFIGURAÇÃO DO SUPABASE
// =====================================================

const SUPABASE_URL = 'https://kvhksuqyjjufncgfjpxd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_5FePpcwCjEhjW5ZauEvPSw_DbGkUePa';

// Inicializa o cliente Supabase
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// =====================================================
// Helpers de Status (tradução amigável)
// =====================================================

const STATUS_LABELS = {
  pending: 'Aguardando início',
  going_to_pickup: 'A caminho da coleta',
  arrived_pickup: 'Chegou na coleta',
  picked_up: 'Pedido coletado',
  in_transit: 'A caminho da entrega',
  arrived_delivery: 'Chegou no destino',
  delivered: 'Entregue',
  cancelled: 'Cancelado'
};

const STATUS_COLORS = {
  pending: '#6b7280',
  going_to_pickup: '#3b82f6',
  arrived_pickup: '#8b5cf6',
  picked_up: '#f59e0b',
  in_transit: '#06b6d4',
  arrived_delivery: '#10b981',
  delivered: '#22c55e',
  cancelled: '#ef4444'
};

function getStatusLabel(status) {
  return STATUS_LABELS[status] || status;
}

function getStatusColor(status) {
  return STATUS_COLORS[status] || '#6b7280';
}

// Gera código de rastreio no formato ENT-XXXXX
function generateTrackingCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'ENT-';
  for (let i = 0; i < 5; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}
