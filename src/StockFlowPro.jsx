import React, { useState, useEffect, useMemo } from 'react';
import {
  LayoutDashboard,
  Package,
  ArrowLeftRight,
  ShoppingCart,
  Truck,
  Users,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Store,
  ShieldCheck,
  Barcode,
  Printer,
  Download,
  Edit3,
  Trash2,
  Eye,
  X,
  Menu,
  ChevronRight,
  Sparkles,
  RefreshCw,
  FileText,
  CreditCard,
  Banknote,
  Smartphone,
  Building2,
  Layers,
  ClipboardList,
  ArrowUpRight,
  ArrowDownRight,
  Lock,
  UserPlus,
  Check,
  Wallet,
  Globe,
  Percent,
  Receipt,
  Copy,
  ToggleLeft,
  ToggleRight,
  Hash,
  ShieldAlert,
  Landmark,
  KeyRound,
  Award,
  Sparkle,
  Rocket,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// CONSTANTES, PLANOS SAAS E SEEDS MULTI-TENANT ISOLADOS POR LOJA
// ============================================================================

const STORAGE_KEY = 'stockflow_pro_multitenant_v2';

const DEFAULT_HOTMART_KEYS = [
  { code: 'HOTMART-PRO-2026', plan: 'Pro', buyerEmail: 'cliente.pro@hotmart.com', used: false },
  { code: 'HOTMART-ENT-2026', plan: 'Enterprise', buyerEmail: 'cliente.ent@hotmart.com', used: false }
];

const SAAS_PLANS = {
  Starter: {
    name: 'Starter',
    priceMT: 1490,
    maxSkus: 50,
    maxUsers: 2,
    maxPaymentMethods: 3,
    badge: 'Essencial',
    description: 'Ideal para pequenas lojas e quiosques iniciando a digitalização.',
    features: [
      'Até 50 produtos (SKUs) ativos',
      'Até 2 utilizadores na equipa',
      'Até 3 meios de pagamento ativos',
      'PDV & Kardex básico',
      'Relatórios essenciais de estoque'
    ]
  },
  Pro: {
    name: 'Pro',
    priceMT: 3490,
    maxSkus: 500,
    maxUsers: 10,
    maxPaymentMethods: 999,
    badge: 'Mais Popular',
    description: 'Para farmácias, minimercados e lojas em crescimento acelerado.',
    features: [
      'Até 500 produtos (SKUs) ativos',
      'Até 10 utilizadores com perfis',
      'Meios de pagamento ilimitados (M-Pesa, Bancos, PayPal)',
      'Reposição inteligente & Ordens de Compra',
      'Auditoria completa & Backup JSON'
    ]
  },
  Enterprise: {
    name: 'Enterprise',
    priceMT: 7990,
    maxSkus: 99999,
    maxUsers: 999,
    maxPaymentMethods: 999,
    badge: 'Ilimitado',
    description: 'Operações de alto volume com capacidade ilimitada e prioridade.',
    features: [
      'Produtos (SKUs) ilimitados',
      'Equipa ilimitada',
      'Meios de pagamento ilimitados',
      'Multi-loja corporativo & IVA avançado',
      'Suporte prioritário 24/7'
    ]
  }
};

const CURRENCIES = {
  MT: { code: 'MT', symbol: 'MT', locale: 'pt-MZ', name: 'Metical Moçambicano (MT)' },
  BRL: { code: 'BRL', symbol: 'R$', locale: 'pt-BR', name: 'Real Brasileiro (R$)' },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', name: 'Dólar Americano ($)' },
  EUR: { code: 'EUR', symbol: '€', locale: 'pt-PT', name: 'Euro (€)' }
};

const MOZ_BANKS = [
  'Millennium bim',
  'BCI (Banco Comercial e de Investimentos)',
  'Standard Bank Moçambique',
  'Absa Bank Moçambique',
  'Moza Banco',
  'FNB Moçambique',
  'Nedbank Moçambique',
  'Access Bank',
  'Outro Banco Internacional'
];

const MOZ_WALLETS = [
  { id: 'M-Pesa', label: 'M-Pesa (Vodacom)', prefixHint: '84 / 85' },
  { id: 'e-Mola', label: 'e-Mola (Movitel)', prefixHint: '86 / 87' },
  { id: 'mKesh', label: 'mKesh (Tmcel)', prefixHint: '82 / 83' }
];

const INITIAL_DATABASE = {
  stores: [
    {
      id: 'store-farmacia-maputo',
      name: 'Farmácia Vida & Saúde - Maputo',
      nuit: '400892341',
      segment: 'Farmácia & Parafarmácia',
      email: 'geral@vidasaude.co.mz',
      phone: '+258 84 320 1190',
      address: 'Av. Julius Nyerere, nº 1420, Polana Cimento, Maputo',
      currency: 'MT',
      plan: 'Pro',
      vatRate: 0,
      includeVatInPrice: true,
      skuPrefix: 'FAR',
      receiptPrefix: 'VD',
      receiptFooter: 'Conserve este talão para trocas em até 7 dias. Saúde em primeiro lugar!',
      blockOutOfStockSale: true,
      lowStockThresholdDefault: 15,
      createdAt: '2026-01-12'
    },
    {
      id: 'store-tecno-matola',
      name: 'TecnoStore Matola - Eletrónica',
      nuit: '401129874',
      segment: 'Eletrónica, Informática & Acessórios',
      email: 'vendas@tecnostore.co.mz',
      phone: '+258 82 550 8840',
      address: 'Av. da Namaacha, km 3, Cidade da Matola',
      currency: 'MT',
      plan: 'Enterprise',
      vatRate: 16,
      includeVatInPrice: true,
      skuPrefix: 'TEC',
      receiptPrefix: 'FT',
      receiptFooter: 'Garantia de 12 meses mediante apresentação deste talão e selo intacto.',
      blockOutOfStockSale: true,
      lowStockThresholdDefault: 5,
      createdAt: '2026-02-04'
    }
  ],
  hotmartLicenses: DEFAULT_HOTMART_KEYS,
  paymentMethods: [
    {
      id: 'pm-f1',
      storeId: 'store-farmacia-maputo',
      category: 'Numerário / POS',
      provider: 'Numerário (Caixa)',
      label: 'Dinheiro / Numerário',
      accountHolder: 'Caixa Balcão Maputo',
      accountNumber: 'Caixa Principal',
      nibOrCode: '',
      feePercent: 0,
      instructions: 'Conferir notas e devolver troco ao utente.',
      active: true
    },
    {
      id: 'pm-f2',
      storeId: 'store-farmacia-maputo',
      category: 'Carteira Móvel',
      provider: 'M-Pesa',
      label: 'M-Pesa Comerciante Vodacom',
      accountHolder: 'Farmácia Vida & Saúde Lda',
      accountNumber: '84 320 1190',
      nibOrCode: 'Cód. Agente: 509421',
      feePercent: 0,
      instructions: 'Transferir para o número M-Pesa acima ou usar Código de Comerciante 509421.',
      active: true
    },
    {
      id: 'pm-f3',
      storeId: 'store-farmacia-maputo',
      category: 'Carteira Móvel',
      provider: 'e-Mola',
      label: 'e-Mola Movitel',
      accountHolder: 'Farmácia Vida & Saúde Lda',
      accountNumber: '86 440 2210',
      nibOrCode: '',
      feePercent: 0,
      instructions: 'Enviar via e-Mola e confirmar SMS de receção.',
      active: true
    },
    {
      id: 'pm-f4',
      storeId: 'store-farmacia-maputo',
      category: 'Bancário',
      provider: 'Millennium bim',
      label: 'Transferência Millennium bim',
      accountHolder: 'Farmácia Vida & Saúde Lda',
      accountNumber: '194827104',
      nibOrCode: '0001 0000 0019 4827 1045 7',
      feePercent: 0,
      instructions: 'Transferência interbancária imediata ou depósito direto.',
      active: true
    },
    {
      id: 'pm-f5',
      storeId: 'store-farmacia-maputo',
      category: 'PayPal',
      provider: 'PayPal',
      label: 'PayPal Internacional',
      accountHolder: 'pagamentos@vidasaude.co.mz',
      accountNumber: 'pagamentos@vidasaude.co.mz',
      nibOrCode: 'paypal.me/vidasaudemp',
      feePercent: 3.5,
      instructions: 'Para clientes internacionais e seguros estrangeiros.',
      active: false
    },
    {
      id: 'pm-t1',
      storeId: 'store-tecno-matola',
      category: 'Numerário / POS',
      provider: 'POS Multibanco / Cartão',
      label: 'Terminal POS (Visa / Ponto24)',
      accountHolder: 'TecnoStore Matola SA',
      accountNumber: 'Terminal #01 - BCI',
      nibOrCode: '',
      feePercent: 0,
      instructions: 'Aceita cartões Ponto24, Visa e Mastercard.',
      active: true
    },
    {
      id: 'pm-t2',
      storeId: 'store-tecno-matola',
      category: 'Carteira Móvel',
      provider: 'M-Pesa',
      label: 'M-Pesa TecnoStore',
      accountHolder: 'TecnoStore Matola SA',
      accountNumber: '85 710 9900',
      nibOrCode: 'Cód. Comerciante: 881204',
      feePercent: 0,
      instructions: 'Pagamento instantâneo via M-Pesa Vodacom.',
      active: true
    },
    {
      id: 'pm-t3',
      storeId: 'store-tecno-matola',
      category: 'Bancário',
      provider: 'BCI (Banco Comercial e de Investimentos)',
      label: 'Conta Empresarial BCI',
      accountHolder: 'TecnoStore Matola SA',
      accountNumber: '9021883410001',
      nibOrCode: '0008 0000 9021 8834 1019 2',
      feePercent: 0,
      instructions: 'Indicar o nº da fatura no descritivo da transferência.',
      active: true
    },
    {
      id: 'pm-t4',
      storeId: 'store-tecno-matola',
      category: 'PayPal',
      provider: 'PayPal',
      label: 'PayPal Corporate (USD/MT)',
      accountHolder: 'billing@tecnostore.co.mz',
      accountNumber: 'billing@tecnostore.co.mz',
      nibOrCode: 'paypal.me/tecnostoremz',
      feePercent: 2.9,
      instructions: 'Pagamentos online de empresas estrangeiras.',
      active: true
    }
  ],
  saasInvoices: [
    {
      id: 'SUB-2026-01',
      storeId: 'store-farmacia-maputo',
      plan: 'Pro',
      amountMT: 3490,
      paymentMethod: 'M-Pesa (84 320 1190)',
      reference: 'MP261201.1422.A9182',
      status: 'Pago',
      paidAt: '2026-12-01'
    },
    {
      id: 'SUB-2026-02',
      storeId: 'store-tecno-matola',
      plan: 'Enterprise',
      amountMT: 7990,
      paymentMethod: 'Transferência BCI',
      reference: 'TRF-BCI-998120',
      status: 'Pago',
      paidAt: '2026-12-02'
    }
  ],
  users: [
    {
      id: 'usr-f1',
      storeId: 'store-farmacia-maputo',
      name: 'Dra. Helena Nhantumbo',
      email: 'helena@vidasaude.co.mz',
      password: '123',
      role: 'Administrador',
      active: true
    },
    {
      id: 'usr-f2',
      storeId: 'store-farmacia-maputo',
      name: 'Carlos Sitoe',
      email: 'caixa@vidasaude.co.mz',
      password: '123',
      role: 'Operador de Caixa',
      active: true
    },
    {
      id: 'usr-t1',
      storeId: 'store-tecno-matola',
      name: 'Eng. Sérgio Mondlane',
      email: 'sergio@tecnostore.co.mz',
      password: '123',
      role: 'Administrador',
      active: true
    },
    {
      id: 'usr-t2',
      storeId: 'store-tecno-matola',
      name: 'Mónica Cossa',
      email: 'stock@tecnostore.co.mz',
      password: '123',
      role: 'Estoquista',
      active: true
    }
  ],
  suppliers: [
    {
      id: 'sup-f1',
      storeId: 'store-farmacia-maputo',
      company: 'Medimoc Distribuidora Farmacêutica',
      contact: 'Dr. Alberto Macamo',
      nuit: '400112233',
      phone: '+258 21 402 900',
      email: 'pedidos@medimoc.co.mz',
      leadTimeDays: 2
    },
    {
      id: 'sup-f2',
      storeId: 'store-farmacia-maputo',
      company: 'BioPharma Moçambique Lda',
      contact: 'Sónia Guebuza',
      nuit: '400556677',
      phone: '+258 84 900 1212',
      email: 'comercial@biopharma.co.mz',
      leadTimeDays: 4
    },
    {
      id: 'sup-t1',
      storeId: 'store-tecno-matola',
      company: 'AfriTech Importações & Distribuição',
      contact: 'Nuno Tavares',
      nuit: '400998811',
      phone: '+258 84 700 3311',
      email: 'b2b@afritech.co.mz',
      leadTimeDays: 5
    },
    {
      id: 'sup-t2',
      storeId: 'store-tecno-matola',
      company: 'Global Gadgets SA',
      contact: 'Lígia Fernandes',
      nuit: '400774411',
      phone: '+258 86 410 9900',
      email: 'vendas@globalgadgets.co.mz',
      leadTimeDays: 3
    }
  ],
  products: [
    {
      id: 'prd-f1',
      storeId: 'store-farmacia-maputo',
      sku: 'FAR-1001',
      name: 'Paracetamol 500mg (Caixa 20 Comp.)',
      category: 'Analgésicos',
      supplierId: 'sup-f1',
      costPrice: 45,
      salePrice: 95,
      stock: 140,
      minStock: 30,
      unit: 'Cx',
      expiryDate: '2027-08-15',
      batch: 'LOT-A92',
      active: true
    },
    {
      id: 'prd-f2',
      storeId: 'store-farmacia-maputo',
      sku: 'FAR-1002',
      name: 'Amoxicilina 500mg Cápsulas',
      category: 'Antibióticos',
      supplierId: 'sup-f1',
      costPrice: 120,
      salePrice: 240,
      stock: 12,
      minStock: 25,
      unit: 'Cx',
      expiryDate: '2027-03-10',
      batch: 'LOT-B14',
      active: true
    },
    {
      id: 'prd-f3',
      storeId: 'store-farmacia-maputo',
      sku: 'FAR-1003',
      name: 'Vitamina C Efervescente 1g',
      category: 'Suplementos',
      supplierId: 'sup-f2',
      costPrice: 180,
      salePrice: 320,
      stock: 58,
      minStock: 15,
      unit: 'Un',
      expiryDate: '2027-11-20',
      batch: 'LOT-V08',
      active: true
    },
    {
      id: 'prd-f4',
      storeId: 'store-farmacia-maputo',
      sku: 'FAR-1004',
      name: 'Álcool Etílico 70% Antisséptico 1L',
      category: 'Higiene & Assepsia',
      supplierId: 'sup-f2',
      costPrice: 85,
      salePrice: 160,
      stock: 0,
      minStock: 20,
      unit: 'L',
      expiryDate: '2028-01-30',
      batch: 'LOT-H44',
      active: true
    },
    {
      id: 'prd-f5',
      storeId: 'store-farmacia-maputo',
      sku: 'FAR-1005',
      name: 'Medidor de Pressão Arterial Digital',
      category: 'Equipamentos',
      supplierId: 'sup-f1',
      costPrice: 1450,
      salePrice: 2490,
      stock: 9,
      minStock: 5,
      unit: 'Un',
      expiryDate: '',
      batch: 'EQ-2026',
      active: true
    },
    {
      id: 'prd-t1',
      storeId: 'store-tecno-matola',
      sku: 'TEC-5001',
      name: 'Portátil Lenovo ThinkPad E14 i5 16GB/512GB',
      category: 'Computadores',
      supplierId: 'sup-t1',
      costPrice: 38500,
      salePrice: 49900,
      stock: 8,
      minStock: 3,
      unit: 'Un',
      expiryDate: '',
      batch: 'SN-LNV26',
      active: true
    },
    {
      id: 'prd-t2',
      storeId: 'store-tecno-matola',
      sku: 'TEC-5002',
      name: 'Smartphone Samsung Galaxy A55 256GB',
      category: 'Smartphones',
      supplierId: 'sup-t2',
      costPrice: 21000,
      salePrice: 27500,
      stock: 2,
      minStock: 6,
      unit: 'Un',
      expiryDate: '',
      batch: 'SN-SAM55',
      active: true
    },
    {
      id: 'prd-t3',
      storeId: 'store-tecno-matola',
      sku: 'TEC-5003',
      name: 'Router Wi-Fi 6 Dual Band Gigabit',
      category: 'Redes & Internet',
      supplierId: 'sup-t1',
      costPrice: 2400,
      salePrice: 3850,
      stock: 24,
      minStock: 8,
      unit: 'Un',
      expiryDate: '',
      batch: 'NET-600',
      active: true
    },
    {
      id: 'prd-t4',
      storeId: 'store-tecno-matola',
      sku: 'TEC-5004',
      name: 'Disco SSD NVMe 1TB Alta Velocidade',
      category: 'Componentes',
      supplierId: 'sup-t1',
      costPrice: 3900,
      salePrice: 5800,
      stock: 0,
      minStock: 5,
      unit: 'Un',
      expiryDate: '',
      batch: 'SSD-1T',
      active: true
    }
  ],
  movements: [
    {
      id: 'mov-f1',
      storeId: 'store-farmacia-maputo',
      productId: 'prd-f1',
      type: 'ENTRADA',
      reason: 'Compra de Fornecedor (Guia #8821)',
      quantity: 100,
      prevStock: 40,
      newStock: 140,
      unitCost: 45,
      userName: 'Dra. Helena Nhantumbo',
      createdAt: '2026-12-13 09:15'
    },
    {
      id: 'mov-f2',
      storeId: 'store-farmacia-maputo',
      productId: 'prd-f2',
      type: 'SAIDA',
      reason: 'Venda PDV #VD-1001',
      quantity: 8,
      prevStock: 20,
      newStock: 12,
      unitCost: 120,
      userName: 'Carlos Sitoe',
      createdAt: '2026-12-14 10:30'
    },
    {
      id: 'mov-t1',
      storeId: 'store-tecno-matola',
      productId: 'prd-t1',
      type: 'ENTRADA',
      reason: 'Importação Lote #IMP-402',
      quantity: 10,
      prevStock: 0,
      newStock: 10,
      unitCost: 38500,
      userName: 'Mónica Cossa',
      createdAt: '2026-12-12 14:20'
    },
    {
      id: 'mov-t2',
      storeId: 'store-tecno-matola',
      productId: 'prd-t1',
      type: 'SAIDA',
      reason: 'Venda PDV #VD-5001',
      quantity: 2,
      prevStock: 10,
      newStock: 8,
      unitCost: 38500,
      userName: 'Eng. Sérgio Mondlane',
      createdAt: '2026-12-14 11:05'
    }
  ],
  sales: [
    {
      id: 'VD-1001',
      storeId: 'store-farmacia-maputo',
      items: [
        { productId: 'prd-f2', name: 'Amoxicilina 500mg Cápsulas', qty: 8, price: 240, cost: 120 }
      ],
      subtotal: 1920,
      discount: 0,
      total: 1920,
      profit: 960,
      paymentMethod: 'M-Pesa',
      amountPaid: 2000,
      change: 80,
      customerName: 'Utente Balcão',
      sellerName: 'Carlos Sitoe',
      transactionRef: 'MP261214.1030.X11',
      vatAmount: 0,
      createdAt: '2026-12-14 10:30'
    },
    {
      id: 'VD-5001',
      storeId: 'store-tecno-matola',
      items: [
        {
          productId: 'prd-t1',
          name: 'Portátil Lenovo ThinkPad E14 i5 16GB/512GB',
          qty: 2,
          price: 49900,
          cost: 38500
        }
      ],
      subtotal: 99800,
      discount: 1800,
      total: 98000,
      profit: 21000,
      paymentMethod: 'Terminal POS (Visa / Ponto24)',
      amountPaid: 98000,
      change: 0,
      customerName: 'Construtora Horizonte Lda',
      sellerName: 'Eng. Sérgio Mondlane',
      transactionRef: 'POS-88412',
      vatAmount: 13517.24,
      createdAt: '2026-12-14 11:05'
    }
  ],
  purchaseOrders: [
    {
      id: 'OC-101',
      storeId: 'store-farmacia-maputo',
      supplierId: 'sup-f1',
      items: [
        { productId: 'prd-f2', name: 'Amoxicilina 500mg Cápsulas', qty: 40, unitCost: 120 }
      ],
      totalCost: 4800,
      status: 'Pendente',
      createdAt: '2026-12-14 08:45'
    }
  ]
};

// ============================================================================
// FUNÇÕES UTILITÁRIAS
// ============================================================================

const formatMoney = (amount, currencyCode = 'MT') => {
  const num = Number(amount || 0);
  const formatted = new Intl.NumberFormat('pt-PT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);

  if (currencyCode === 'MT') return `${formatted} MT`;
  if (currencyCode === 'BRL') return `R$ ${formatted}`;
  if (currencyCode === 'USD') return `$ ${formatted}`;
  if (currencyCode === 'EUR') return `€ ${formatted}`;
  return `${formatted} ${currencyCode}`;
};

const getNowString = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
};

const generateSku = (prefix = 'PRD') => {
  const clean = prefix.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3) || 'PRD';
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `${clean}-${rand}`;
};

// ============================================================================
// COMPONENTE PRINCIPAL DO SAAS
// ============================================================================

export default function App() {
  const [db, setDb] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.stores) && parsed.stores.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Erro ao carregar dados:', e);
    }
    return INITIAL_DATABASE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (e) {
      console.error('Erro ao guardar dados:', e);
    }
  }, [db]);

  const [session, setSession] = useState(() => {
    try {
      const savedSession = localStorage.getItem(`${STORAGE_KEY}_session`);
      return savedSession ? JSON.parse(savedSession) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (session) {
        localStorage.setItem(`${STORAGE_KEY}_session`, JSON.stringify(session));
      } else {
        localStorage.removeItem(`${STORAGE_KEY}_session`);
      }
    } catch {
      // ignore
    }
  }, [session]);

  const [authMode, setAuthMode] = useState('login');
  const [showSalesLanding, setShowSalesLanding] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3200 ? null : prev));
    }, 3400);
  };

  const activeStore = useMemo(() => {
    if (!session) return null;
    return db.stores.find((s) => s.id === session.storeId) || null;
  }, [db.stores, session]);

  const activeUser = useMemo(() => {
    if (!session || !activeStore) return null;
    return (
      db.users.find((u) => u.id === session.userId && u.storeId === activeStore.id) || null
    );
  }, [db.users, session, activeStore]);

  const storeData = useMemo(() => {
    if (!activeStore) {
      return {
        products: [],
        suppliers: [],
        movements: [],
        sales: [],
        users: [],
        purchaseOrders: [],
        paymentMethods: [],
        saasInvoices: []
      };
    }
    const sid = activeStore.id;
    return {
      products: db.products.filter((p) => p.storeId === sid),
      suppliers: db.suppliers.filter((s) => s.storeId === sid),
      movements: db.movements.filter((m) => m.storeId === sid),
      sales: db.sales.filter((sa) => sa.storeId === sid),
      users: db.users.filter((u) => u.storeId === sid),
      purchaseOrders: (db.purchaseOrders || []).filter((po) => po.storeId === sid),
      paymentMethods: (db.paymentMethods || []).filter((pm) => pm.storeId === sid),
      saasInvoices: (db.saasInvoices || []).filter((inv) => inv.storeId === sid)
    };
  }, [db, activeStore]);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    const user = db.users.find(
      (u) =>
        u.email.toLowerCase() === loginEmail.trim().toLowerCase() &&
        u.password === loginPassword
    );
    if (!user) {
      setLoginError('E-mail ou palavra-passe inválidos. Verifique os dados ou use o Acesso Rápido Demo.');
      return;
    }
    if (!user.active) {
      setLoginError('Esta conta de utilizador está desativada pelo administrador da loja.');
      return;
    }
    setSession({ storeId: user.storeId, userId: user.id });
    setActiveTab('dashboard');
    showToast(`Bem-vindo(a), ${user.name}!`);
  };

  const handleQuickDemoLogin = (storeId) => {
    const adminUser = db.users.find(
      (u) => u.storeId === storeId && u.role === 'Administrador'
    );
    if (adminUser) {
      setSession({ storeId, userId: adminUser.id });
      setActiveTab('dashboard');
      const st = db.stores.find((s) => s.id === storeId);
      showToast(`Sessão iniciada em ${st?.name}`);
    }
  };

  const handleRegisterNewStore = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const storeName = fd.get('storeName')?.toString().trim();
    const nuit = fd.get('nuit')?.toString().trim();
    const segment = fd.get('segment')?.toString().trim() || 'Comércio Geral';
    const phone = fd.get('phone')?.toString().trim();
    const address = fd.get('address')?.toString().trim();
    const currency = fd.get('currency')?.toString() || 'MT';
    let plan = fd.get('plan')?.toString() || 'Starter';
    const hotmartLicenseCode = fd.get('hotmartLicense')?.toString().trim().toUpperCase();

    const adminName = fd.get('adminName')?.toString().trim();
    const adminEmail = fd.get('adminEmail')?.toString().trim().toLowerCase();
    const adminPassword = fd.get('adminPassword')?.toString();

    if (!storeName || !adminName || !adminEmail || !adminPassword) return;

    let matchedLicense = null;
    if (hotmartLicenseCode) {
      const licenses = db.hotmartLicenses || DEFAULT_HOTMART_KEYS;
      matchedLicense = licenses.find(
        (l) => l.code.toUpperCase() === hotmartLicenseCode && !l.used
      );
      if (!matchedLicense) {
        showToast(
          'Código de Licença Hotmart inválido ou já utilizado. Use HOTMART-PRO-2026 para testar ou deixe em branco.',
          'error'
        );
        return;
      }
      plan = matchedLicense.plan;
    }

    const emailExists = db.users.some((u) => u.email.toLowerCase() === adminEmail);
    if (emailExists) {
      showToast('Este e-mail já está registado noutra loja. Use outro e-mail.', 'error');
      return;
    }

    const newStoreId = `store-${Date.now()}`;
    const newUserId = `usr-${Date.now()}`;
    const skuPref = storeName.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 3) || 'PRD';

    const newStore = {
      id: newStoreId,
      name: storeName,
      nuit: nuit || 'N/D',
      segment,
      email: adminEmail,
      phone: phone || '',
      address: address || '',
      currency,
      plan,
      vatRate: 16,
      includeVatInPrice: true,
      skuPrefix: skuPref,
      receiptPrefix: 'VD',
      receiptFooter: 'Obrigado pela preferência! Volte sempre.',
      blockOutOfStockSale: true,
      lowStockThresholdDefault: 10,
      createdAt: new Date().toISOString().split('T')[0]
    };

    const defaultMethods = [
      {
        id: `pm-${Date.now()}-1`,
        storeId: newStoreId,
        category: 'Numerário / POS',
        provider: 'Numerário (Caixa)',
        label: 'Dinheiro / Numerário',
        accountHolder: storeName,
        accountNumber: 'Caixa Principal',
        nibOrCode: '',
        feePercent: 0,
        instructions: 'Pagamento em dinheiro vivo no balcão.',
        active: true
      },
      {
        id: `pm-${Date.now()}-2`,
        storeId: newStoreId,
        category: 'Carteira Móvel',
        provider: 'M-Pesa',
        label: 'M-Pesa da Loja',
        accountHolder: storeName,
        accountNumber: phone || '84 000 0000',
        nibOrCode: '',
        feePercent: 0,
        instructions: 'Configure o número M-Pesa oficial em Configurações > Meios de Pagamento.',
        active: true
      }
    ];

    const newAdmin = {
      id: newUserId,
      storeId: newStoreId,
      name: adminName,
      email: adminEmail,
      password: adminPassword,
      role: 'Administrador',
      active: true
    };

    setDb((prev) => ({
      ...prev,
      stores: [...prev.stores, newStore],
      users: [...prev.users, newAdmin],
      paymentMethods: [...(prev.paymentMethods || []), ...defaultMethods],
      hotmartLicenses: matchedLicense
        ? (prev.hotmartLicenses || DEFAULT_HOTMART_KEYS).map((l) =>
            l.code === matchedLicense.code ? { ...l, used: true, usedByStore: storeName } : l
          )
        : prev.hotmartLicenses || DEFAULT_HOTMART_KEYS
    }));

    setSession({ storeId: newStoreId, userId: newUserId });
    setActiveTab('dashboard');
    showToast(
      matchedLicense
        ? `Licença Hotmart ativada! Loja "${storeName}" iniciada no Plano ${plan}.`
        : `Loja "${storeName}" criada com sucesso! Ambiente 100% isolado pronto.`
    );
  };

  const handleGenerateHotmartLicense = (planName, buyerEmail = '') => {
    const prefix = planName === 'Enterprise' ? 'ENT' : 'PRO';
    const code = `HM-${prefix}-${Math.floor(1000 + Math.random() * 9000)}-${new Date().getFullYear()}`;
    const newLic = {
      code,
      plan: planName,
      buyerEmail: buyerEmail || 'comprador@hotmart.com',
      used: false,
      createdAt: getNowString()
    };
    setDb((prev) => ({
      ...prev,
      hotmartLicenses: [newLic, ...(prev.hotmartLicenses || DEFAULT_HOTMART_KEYS)]
    }));
    navigator.clipboard?.writeText(code);
    showToast(`Chave Hotmart ${code} gerada e copiada!`);
  };

  const handleLogout = () => {
    setSession(null);
    setLoginEmail('');
    setLoginPassword('');
    setLoginError('');
  };

  const kpis = useMemo(() => {
    const prods = storeData.products;
    const sales = storeData.sales;
    const movs = storeData.movements;

    const totalCostValue = prods.reduce(
      (acc, p) => acc + Number(p.costPrice || 0) * Number(p.stock || 0),
      0
    );
    const totalSaleValue = prods.reduce(
      (acc, p) => acc + Number(p.salePrice || 0) * Number(p.stock || 0),
      0
    );

    const lowStockItems = prods.filter((p) => p.stock > 0 && p.stock <= p.minStock);
    const outOfStockItems = prods.filter((p) => p.stock <= 0);

    const totalRevenue = sales.reduce((acc, s) => acc + Number(s.total || 0), 0);
    const totalProfit = sales.reduce((acc, s) => acc + Number(s.profit || 0), 0);

    const totalEntriesQty = movs
      .filter((m) => m.type === 'ENTRADA')
      .reduce((acc, m) => acc + Number(m.quantity || 0), 0);
    const totalExitsQty = movs
      .filter((m) => m.type === 'SAIDA')
      .reduce((acc, m) => acc + Number(m.quantity || 0), 0);

    const productSalesMap = {};
    sales.forEach((sale) => {
      sale.items.forEach((it) => {
        if (!productSalesMap[it.productId]) {
          productSalesMap[it.productId] = { name: it.name, qty: 0, revenue: 0 };
        }
        productSalesMap[it.productId].qty += it.qty;
        productSalesMap[it.productId].revenue += it.qty * it.price;
      });
    });

    const topProducts = Object.values(productSalesMap)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    return {
      totalSkus: prods.length,
      totalUnits: prods.reduce((acc, p) => acc + Number(p.stock || 0), 0),
      totalCostValue,
      totalSaleValue,
      lowStockItems,
      outOfStockItems,
      criticalCount: lowStockItems.length + outOfStockItems.length,
      totalRevenue,
      totalProfit,
      salesCount: sales.length,
      totalEntriesQty,
      totalExitsQty,
      topProducts
    };
  }, [storeData]);

  // 1. Produtos
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('Todas');
  const [productStatusFilter, setProductStatusFilter] = useState('Todos');
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productFormSku, setProductFormSku] = useState('');
  const [productFormCost, setProductFormCost] = useState(0);
  const [productFormSale, setProductFormSale] = useState(0);
  const [labelModalProduct, setLabelModalProduct] = useState(null);

  const openNewProductModal = () => {
    const planLimits = SAAS_PLANS[activeStore.plan] || SAAS_PLANS.Starter;
    if (storeData.products.length >= planLimits.maxSkus) {
      showToast(
        `Limite de ${planLimits.maxSkus} SKUs atingido no plano ${activeStore.plan}. Faça upgrade em Configurações.`,
        'error'
      );
      return;
    }
    setEditingProduct(null);
    setProductFormSku(generateSku(activeStore.skuPrefix || activeStore.name));
    setProductFormCost(100);
    setProductFormSale(160);
    setShowProductModal(true);
  };

  const openEditProductModal = (prod) => {
    setEditingProduct(prod);
    setProductFormSku(prod.sku);
    setProductFormCost(prod.costPrice);
    setProductFormSale(prod.salePrice);
    setShowProductModal(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const sku = fd.get('sku')?.toString().trim().toUpperCase();
    const name = fd.get('name')?.toString().trim();
    const category = fd.get('category')?.toString().trim() || 'Geral';
    const supplierId = fd.get('supplierId')?.toString() || '';
    const costPrice = parseFloat(fd.get('costPrice')?.toString() || '0') || 0;
    const salePrice = parseFloat(fd.get('salePrice')?.toString() || '0') || 0;
    const stock = parseInt(fd.get('stock')?.toString() || '0', 10) || 0;
    const minStock = parseInt(fd.get('minStock')?.toString() || '5', 10) || 0;
    const unit = fd.get('unit')?.toString() || 'Un';
    const batch = fd.get('batch')?.toString().trim() || '';
    const expiryDate = fd.get('expiryDate')?.toString() || '';

    if (!sku || !name) return;

    const duplicateSku = storeData.products.some(
      (p) => p.sku.toLowerCase() === sku.toLowerCase() && p.id !== editingProduct?.id
    );
    if (duplicateSku) {
      showToast(`O código SKU "${sku}" já existe nesta loja.`, 'error');
      return;
    }

    if (editingProduct) {
      const stockDiff = stock - editingProduct.stock;
      setDb((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                sku,
                name,
                category,
                supplierId,
                costPrice,
                salePrice,
                stock,
                minStock,
                unit,
                batch,
                expiryDate
              }
            : p
        ),
        movements:
          stockDiff !== 0
            ? [
                {
                  id: `mov-${Date.now()}`,
                  storeId: activeStore.id,
                  productId: editingProduct.id,
                  type: stockDiff > 0 ? 'ENTRADA' : 'SAIDA',
                  reason: 'Ajuste direto no cadastro do produto',
                  quantity: Math.abs(stockDiff),
                  prevStock: editingProduct.stock,
                  newStock: stock,
                  unitCost: costPrice,
                  userName: activeUser.name,
                  createdAt: getNowString()
                },
                ...prev.movements
              ]
            : prev.movements
      }));
      showToast(`Produto "${name}" atualizado!`);
    } else {
      const newProdId = `prd-${Date.now()}`;
      const newProd = {
        id: newProdId,
        storeId: activeStore.id,
        sku,
        name,
        category,
        supplierId,
        costPrice,
        salePrice,
        stock,
        minStock,
        unit,
        batch,
        expiryDate,
        active: true
      };

      setDb((prev) => ({
        ...prev,
        products: [newProd, ...prev.products],
        movements:
          stock > 0
            ? [
                {
                  id: `mov-${Date.now()}`,
                  storeId: activeStore.id,
                  productId: newProdId,
                  type: 'ENTRADA',
                  reason: 'Saldo inicial de cadastro',
                  quantity: stock,
                  prevStock: 0,
                  newStock: stock,
                  unitCost: costPrice,
                  userName: activeUser.name,
                  createdAt: getNowString()
                },
                ...prev.movements
              ]
            : prev.movements
      }));
      showToast(`Produto "${name}" adicionado ao estoque!`);
    }

    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (prod) => {
    setDb((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== prod.id)
    }));
    showToast(`Produto "${prod.name}" removido do catálogo.`);
  };

  const categoriesList = useMemo(() => {
    const set = new Set(storeData.products.map((p) => p.category));
    return ['Todas', ...Array.from(set)];
  }, [storeData.products]);

  const filteredProducts = useMemo(() => {
    return storeData.products.filter((p) => {
      const q = productSearch.toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.batch && p.batch.toLowerCase().includes(q));
      const matchCat =
        productCategoryFilter === 'Todas' || p.category === productCategoryFilter;

      let matchStatus = true;
      if (productStatusFilter === 'Normal') matchStatus = p.stock > p.minStock;
      if (productStatusFilter === 'Baixo')
        matchStatus = p.stock > 0 && p.stock <= p.minStock;
      if (productStatusFilter === 'Esgotado') matchStatus = p.stock <= 0;

      return matchQuery && matchCat && matchStatus;
    });
  }, [storeData.products, productSearch, productCategoryFilter, productStatusFilter]);

  // 2. Movimentações / Kardex
  const [showMovementModal, setShowMovementModal] = useState(false);
  const [movementTypeFilter, setMovementTypeFilter] = useState('TODOS');
  const [movementFormType, setMovementFormType] = useState('ENTRADA');

  const handleRegisterMovement = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const productId = fd.get('productId')?.toString();
    const type = fd.get('type')?.toString() || 'ENTRADA';
    const quantity = parseInt(fd.get('quantity')?.toString() || '0', 10) || 0;
    const reason = fd.get('reason')?.toString().trim() || 'Movimentação manual';
    const unitCost = parseFloat(fd.get('unitCost')?.toString() || '0') || 0;
    const updateCostPrice = fd.get('updateCostPrice') === 'on';

    const prod = storeData.products.find((p) => p.id === productId);
    if (!prod || quantity <= 0) return;

    if (type === 'SAIDA' && quantity > prod.stock) {
      showToast(
        `Quantidade de saída (${quantity}) superior ao estoque atual (${prod.stock} ${prod.unit}).`,
        'error'
      );
      return;
    }

    const newStock = type === 'ENTRADA' ? prod.stock + quantity : prod.stock - quantity;

    const newMovement = {
      id: `mov-${Date.now()}`,
      storeId: activeStore.id,
      productId: prod.id,
      type,
      reason,
      quantity,
      prevStock: prod.stock,
      newStock,
      unitCost: unitCost || prod.costPrice,
      userName: activeUser.name,
      createdAt: getNowString()
    };

    setDb((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === prod.id
          ? {
              ...p,
              stock: newStock,
              costPrice:
                type === 'ENTRADA' && updateCostPrice && unitCost > 0
                  ? unitCost
                  : p.costPrice
            }
          : p
      ),
      movements: [newMovement, ...prev.movements]
    }));

    setShowMovementModal(false);
    showToast(
      `${type === 'ENTRADA' ? 'Entrada' : 'Saída'} de ${quantity} ${prod.unit} registada no Kardex!`
    );
  };

  // 3. PDV / Ponto de Venda Rápido
  const [posSearch, setPosSearch] = useState('');
  const [posCart, setPosCart] = useState([]);
  const [posDiscount, setPosDiscount] = useState(0);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState('');
  const [posTransactionRef, setPosTransactionRef] = useState('');
  const [posAmountPaid, setPosAmountPaid] = useState('');
  const [posCustomerName, setPosCustomerName] = useState('Cliente Balcão');
  const [receiptModalSale, setReceiptModalSale] = useState(null);

  const activePaymentMethods = useMemo(() => {
    return storeData.paymentMethods.filter((pm) => pm.active);
  }, [storeData.paymentMethods]);

  useEffect(() => {
    if (activePaymentMethods.length > 0) {
      const stillValid = activePaymentMethods.some((pm) => pm.id === selectedPaymentMethodId);
      if (!stillValid) {
        setSelectedPaymentMethodId(activePaymentMethods[0].id);
      }
    } else {
      setSelectedPaymentMethodId('');
    }
  }, [activePaymentMethods, selectedPaymentMethodId]);

  const selectedPaymentMethodObj = useMemo(() => {
    return (
      activePaymentMethods.find((pm) => pm.id === selectedPaymentMethodId) ||
      activePaymentMethods[0] ||
      null
    );
  }, [activePaymentMethods, selectedPaymentMethodId]);

  const addToPosCart = (prod) => {
    const blockOut = activeStore?.blockOutOfStockSale !== false;
    if (blockOut && prod.stock <= 0) {
      showToast('Produto esgotado! Bloqueio de venda sem estoque ativo.', 'error');
      return;
    }
    setPosCart((prev) => {
      const existing = prev.find((item) => item.productId === prod.id);
      if (existing) {
        if (blockOut && existing.qty + 1 > prod.stock) {
          showToast(`Estoque máximo disponível atingido (${prod.stock} ${prod.unit}).`, 'error');
          return prev;
        }
        return prev.map((item) =>
          item.productId === prod.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: prod.id,
          sku: prod.sku,
          name: prod.name,
          price: prod.salePrice,
          cost: prod.costPrice,
          qty: 1,
          maxStock: prod.stock
        }
      ];
    });
  };

  const updatePosCartQty = (productId, delta) => {
    const blockOut = activeStore?.blockOutOfStockSale !== false;
    setPosCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          const nextQty = item.qty + delta;
          if (nextQty <= 0) return null;
          if (blockOut && nextQty > item.maxStock) {
            showToast(`Limite de estoque: ${item.maxStock} unidades.`, 'error');
            return item;
          }
          return { ...item, qty: nextQty };
        })
        .filter(Boolean)
    );
  };

  const posTotals = useMemo(() => {
    const subtotal = posCart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const costTotal = posCart.reduce((acc, item) => acc + item.cost * item.qty, 0);
    const validDiscount = Math.min(Math.max(Number(posDiscount) || 0, 0), subtotal);
    const baseAfterDiscount = subtotal - validDiscount;

    const feePct = Number(selectedPaymentMethodObj?.feePercent || 0);
    const feeAmount = feePct > 0 ? (baseAfterDiscount * feePct) / 100 : 0;

    const vatRate = Number(activeStore?.vatRate || 0);
    const includeVat = activeStore?.includeVatInPrice !== false;
    let vatAmount = 0;
    let total = baseAfterDiscount + feeAmount;

    if (vatRate > 0) {
      if (includeVat) {
        vatAmount = baseAfterDiscount - baseAfterDiscount / (1 + vatRate / 100);
      } else {
        vatAmount = (baseAfterDiscount * vatRate) / 100;
        total += vatAmount;
      }
    }

    const profit = baseAfterDiscount - vatAmount - costTotal;
    const paid = parseFloat(posAmountPaid) || total;
    const change = Math.max(paid - total, 0);

    return {
      subtotal,
      discount: validDiscount,
      feePct,
      feeAmount,
      vatRate,
      includeVat,
      vatAmount,
      total,
      profit,
      paid,
      change
    };
  }, [posCart, posDiscount, posAmountPaid, selectedPaymentMethodObj, activeStore]);

  const handleCompletePosSale = () => {
    if (posCart.length === 0) return;
    if (!selectedPaymentMethodObj) {
      showToast(
        'Nenhum meio de pagamento ativo! Cadastre um meio de pagamento em Configurações.',
        'error'
      );
      return;
    }

    const prefix = activeStore.receiptPrefix || 'VD';
    const saleId = `${prefix}-${Math.floor(1000 + Math.random() * 8999)}`;
    const nowStr = getNowString();

    const newSale = {
      id: saleId,
      storeId: activeStore.id,
      items: posCart.map((it) => ({
        productId: it.productId,
        name: it.name,
        qty: it.qty,
        price: it.price,
        cost: it.cost
      })),
      subtotal: posTotals.subtotal,
      discount: posTotals.discount,
      feeAmount: posTotals.feeAmount,
      vatRate: posTotals.vatRate,
      vatAmount: posTotals.vatAmount,
      total: posTotals.total,
      profit: posTotals.profit,
      paymentMethod: selectedPaymentMethodObj.label,
      paymentCategory: selectedPaymentMethodObj.category,
      paymentAccount: selectedPaymentMethodObj.accountNumber,
      transactionRef: posTransactionRef.trim(),
      amountPaid: posTotals.paid,
      change: posTotals.change,
      customerName: posCustomerName.trim() || 'Cliente Balcão',
      sellerName: activeUser.name,
      createdAt: nowStr
    };

    const newMovements = posCart.map((it, idx) => {
      const prod = storeData.products.find((p) => p.id === it.productId);
      const prevStock = prod ? prod.stock : it.qty;
      const newStock = Math.max(prevStock - it.qty, 0);
      return {
        id: `mov-${Date.now()}-${idx}`,
        storeId: activeStore.id,
        productId: it.productId,
        type: 'SAIDA',
        reason: `Venda PDV #${saleId} (${selectedPaymentMethodObj.label})`,
        quantity: it.qty,
        prevStock,
        newStock,
        unitCost: it.cost,
        userName: activeUser.name,
        createdAt: nowStr
      };
    });

    setDb((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        const soldItem = posCart.find((it) => it.productId === p.id);
        if (!soldItem || p.storeId !== activeStore.id) return p;
        return { ...p, stock: Math.max(p.stock - soldItem.qty, 0) };
      }),
      movements: [...newMovements, ...prev.movements],
      sales: [newSale, ...prev.sales]
    }));

    setPosCart([]);
    setPosDiscount(0);
    setPosAmountPaid('');
    setPosTransactionRef('');
    setReceiptModalSale(newSale);
    showToast(`Venda #${saleId} concluída! Estoque atualizado.`);
  };

  // 4. Fornecedores e Ordens de Reposição
  const [showSupplierModal, setShowSupplierModal] = useState(false);

  const handleSaveSupplier = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const company = fd.get('company')?.toString().trim();
    if (!company) return;

    const newSup = {
      id: `sup-${Date.now()}`,
      storeId: activeStore.id,
      company,
      contact: fd.get('contact')?.toString().trim() || '',
      nuit: fd.get('nuit')?.toString().trim() || '',
      phone: fd.get('phone')?.toString().trim() || '',
      email: fd.get('email')?.toString().trim() || '',
      leadTimeDays: parseInt(fd.get('leadTimeDays')?.toString() || '3', 10) || 3
    };

    setDb((prev) => ({
      ...prev,
      suppliers: [...prev.suppliers, newSup]
    }));
    setShowSupplierModal(false);
    showToast(`Fornecedor "${company}" registado!`);
  };

  const handleCreateReplenishmentOrder = (prod) => {
    const suggestedQty = Math.max(prod.minStock * 2 - prod.stock, 10);
    const newOrder = {
      id: `OC-${Math.floor(100 + Math.random() * 899)}`,
      storeId: activeStore.id,
      supplierId: prod.supplierId || storeData.suppliers[0]?.id || '',
      items: [
        {
          productId: prod.id,
          name: prod.name,
          qty: suggestedQty,
          unitCost: prod.costPrice
        }
      ],
      totalCost: suggestedQty * prod.costPrice,
      status: 'Pendente',
      createdAt: getNowString()
    };

    setDb((prev) => ({
      ...prev,
      purchaseOrders: [newOrder, ...(prev.purchaseOrders || [])]
    }));
    showToast(`Ordem de Compra ${newOrder.id} gerada (+${suggestedQty} ${prod.unit})!`);
  };

  const handleReceivePurchaseOrder = (po) => {
    const nowStr = getNowString();
    const entryMovements = [];

    setDb((prev) => {
      const updatedProducts = prev.products.map((p) => {
        if (p.storeId !== activeStore.id) return p;
        const item = po.items.find((i) => i.productId === p.id);
        if (!item) return p;
        const prevStock = p.stock;
        const newStock = prevStock + item.qty;
        entryMovements.push({
          id: `mov-${Date.now()}-${p.id}`,
          storeId: activeStore.id,
          productId: p.id,
          type: 'ENTRADA',
          reason: `Receção Ordem de Compra #${po.id}`,
          quantity: item.qty,
          prevStock,
          newStock,
          unitCost: item.unitCost,
          userName: activeUser.name,
          createdAt: nowStr
        });
        return { ...p, stock: newStock };
      });

      return {
        ...prev,
        products: updatedProducts,
        movements: [...entryMovements, ...prev.movements],
        purchaseOrders: (prev.purchaseOrders || []).map((o) =>
          o.id === po.id ? { ...o, status: 'Recebida' } : o
        )
      };
    });

    showToast(`Ordem ${po.id} recebida e estoque atualizado no Kardex!`);
  };

  // 5. Equipa e Utilizadores da Loja
  const [showUserModal, setShowUserModal] = useState(false);

  const handleAddStoreUser = (e) => {
    e.preventDefault();
    const planLimits = SAAS_PLANS[activeStore.plan] || SAAS_PLANS.Starter;
    if (storeData.users.length >= planLimits.maxUsers) {
      showToast(
        `Limite de ${planLimits.maxUsers} utilizadores atingido no plano ${activeStore.plan}.`,
        'error'
      );
      return;
    }

    const fd = new FormData(e.target);
    const name = fd.get('name')?.toString().trim();
    const email = fd.get('email')?.toString().trim().toLowerCase();
    const role = fd.get('role')?.toString() || 'Operador de Caixa';
    const password = fd.get('password')?.toString() || '123';

    if (!name || !email) return;

    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      showToast('Este e-mail já está em uso no sistema.', 'error');
      return;
    }

    const newUsr = {
      id: `usr-${Date.now()}`,
      storeId: activeStore.id,
      name,
      email,
      password,
      role,
      active: true
    };

    setDb((prev) => ({
      ...prev,
      users: [...prev.users, newUsr]
    }));
    setShowUserModal(false);
    showToast(`Utilizador "${name}" adicionado à equipa!`);
  };

  const handleToggleUserStatus = (usr) => {
    setDb((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === usr.id ? { ...u, active: !u.active } : u
      )
    }));
    showToast(
      !usr.active
        ? `Acesso de ${usr.name} reativado.`
        : `Acesso de ${usr.name} desativado.`
    );
  };

  // 6. Configurações da Loja, Formas de Pagamento & Assinatura SaaS
  const [settingsSubTab, setSettingsSubTab] = useState('general');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [editingPaymentMethod, setEditingPaymentMethod] = useState(null);
  const [pmFormCategory, setPmFormCategory] = useState('Carteira Móvel');
  const [pmFormProvider, setPmFormProvider] = useState('M-Pesa');

  const [upgradeTargetPlan, setUpgradeTargetPlan] = useState(null);
  const [saasReceiptModal, setSaasReceiptModal] = useState(null);
  const [showResetStoreConfirm, setShowResetStoreConfirm] = useState(false);

  const openNewPaymentMethodModal = (defaultCat = 'Carteira Móvel') => {
    const planLimits = SAAS_PLANS[activeStore.plan] || SAAS_PLANS.Starter;
    const currentActiveCount = storeData.paymentMethods.filter((m) => m.active).length;
    if (currentActiveCount >= planLimits.maxPaymentMethods) {
      showToast(
        `O plano ${activeStore.plan} permite até ${planLimits.maxPaymentMethods} meios de pagamento ativos. Faça upgrade para Pro.`,
        'error'
      );
      return;
    }
    setEditingPaymentMethod(null);
    setPmFormCategory(defaultCat);
    if (defaultCat === 'Carteira Móvel') setPmFormProvider('M-Pesa');
    if (defaultCat === 'Bancário') setPmFormProvider('Millennium bim');
    if (defaultCat === 'PayPal') setPmFormProvider('PayPal');
    if (defaultCat === 'Numerário / POS') setPmFormProvider('Numerário (Caixa)');
    setShowPaymentModal(true);
  };

  const openEditPaymentMethodModal = (pm) => {
    setEditingPaymentMethod(pm);
    setPmFormCategory(pm.category);
    setPmFormProvider(pm.provider);
    setShowPaymentModal(true);
  };

  const handleSavePaymentMethod = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const category = pmFormCategory;
    const provider = fd.get('provider')?.toString().trim() || pmFormProvider;
    const label = fd.get('label')?.toString().trim();
    const accountHolder = fd.get('accountHolder')?.toString().trim();
    const accountNumber = fd.get('accountNumber')?.toString().trim();
    const nibOrCode = fd.get('nibOrCode')?.toString().trim() || '';
    const feePercent = parseFloat(fd.get('feePercent')?.toString() || '0') || 0;
    const instructions = fd.get('instructions')?.toString().trim() || '';

    if (!label || !accountNumber) return;

    if (editingPaymentMethod) {
      setDb((prev) => ({
        ...prev,
        paymentMethods: (prev.paymentMethods || []).map((pm) =>
          pm.id === editingPaymentMethod.id
            ? {
                ...pm,
                category,
                provider,
                label,
                accountHolder,
                accountNumber,
                nibOrCode,
                feePercent,
                instructions
              }
            : pm
        )
      }));
      showToast(`Meio de pagamento "${label}" atualizado!`);
    } else {
      const newPm = {
        id: `pm-${Date.now()}`,
        storeId: activeStore.id,
        category,
        provider,
        label,
        accountHolder: accountHolder || activeStore.name,
        accountNumber,
        nibOrCode,
        feePercent,
        instructions,
        active: true
      };
      setDb((prev) => ({
        ...prev,
        paymentMethods: [...(prev.paymentMethods || []), newPm]
      }));
      showToast(`Meio de pagamento "${label}" adicionado e disponível no PDV!`);
    }

    setShowPaymentModal(false);
    setEditingPaymentMethod(null);
  };

  const handleTogglePaymentMethod = (pm) => {
    if (!pm.active) {
      const planLimits = SAAS_PLANS[activeStore.plan] || SAAS_PLANS.Starter;
      const currentActiveCount = storeData.paymentMethods.filter((m) => m.active).length;
      if (currentActiveCount >= planLimits.maxPaymentMethods) {
        showToast(
          `Limite de ${planLimits.maxPaymentMethods} meios ativos atingido no plano ${activeStore.plan}.`,
          'error'
        );
        return;
      }
    }
    setDb((prev) => ({
      ...prev,
      paymentMethods: (prev.paymentMethods || []).map((m) =>
        m.id === pm.id ? { ...m, active: !m.active } : m
      )
    }));
    showToast(
      !pm.active
        ? `"${pm.label}" ativado no PDV!`
        : `"${pm.label}" desativado do PDV.`
    );
  };

  const handleDeletePaymentMethod = (pm) => {
    setDb((prev) => ({
      ...prev,
      paymentMethods: (prev.paymentMethods || []).filter((m) => m.id !== pm.id)
    }));
    showToast(`Meio de pagamento "${pm.label}" removido.`);
  };

  const handleUpdateStoreSettings = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get('name')?.toString().trim();
    const nuit = fd.get('nuit')?.toString().trim();
    const segment = fd.get('segment')?.toString().trim();
    const email = fd.get('email')?.toString().trim();
    const phone = fd.get('phone')?.toString().trim();
    const address = fd.get('address')?.toString().trim();
    const currency = fd.get('currency')?.toString() || 'MT';
    const vatRate = parseFloat(fd.get('vatRate')?.toString() || '0') || 0;
    const includeVatInPrice = fd.get('includeVatInPrice') === 'true';
    const skuPrefix =
      fd.get('skuPrefix')?.toString().trim().toUpperCase().slice(0, 5) || 'PRD';
    const receiptPrefix =
      fd.get('receiptPrefix')?.toString().trim().toUpperCase().slice(0, 5) || 'VD';
    const receiptFooter = fd.get('receiptFooter')?.toString().trim() || '';
    const blockOutOfStockSale = fd.get('blockOutOfStockSale') === 'on';
    const lowStockThresholdDefault =
      parseInt(fd.get('lowStockThresholdDefault')?.toString() || '10', 10) || 10;

    if (!name) return;

    setDb((prev) => ({
      ...prev,
      stores: prev.stores.map((s) =>
        s.id === activeStore.id
          ? {
              ...s,
              name,
              nuit,
              segment,
              email,
              phone,
              address,
              currency,
              vatRate,
              includeVatInPrice,
              skuPrefix,
              receiptPrefix,
              receiptFooter,
              blockOutOfStockSale,
              lowStockThresholdDefault
            }
          : s
      )
    }));
    showToast('Configurações cadastrais e fiscais guardadas com sucesso!');
  };

  const handleConfirmPlanCheckout = (e) => {
    e.preventDefault();
    if (!upgradeTargetPlan) return;
    const fd = new FormData(e.target);
    const payChannel = fd.get('payChannel')?.toString() || 'M-Pesa';
    const reference =
      fd.get('reference')?.toString().trim() ||
      `REF-${Math.floor(100000 + Math.random() * 899999)}`;

    const planObj = SAAS_PLANS[upgradeTargetPlan];
    if (!planObj) return;

    const newInvoice = {
      id: `SUB-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 899)}`,
      storeId: activeStore.id,
      plan: planObj.name,
      amountMT: planObj.priceMT,
      paymentMethod: payChannel,
      reference,
      status: 'Pago',
      paidAt: new Date().toISOString().split('T')[0]
    };

    setDb((prev) => ({
      ...prev,
      stores: prev.stores.map((s) =>
        s.id === activeStore.id ? { ...s, plan: planObj.name } : s
      ),
      saasInvoices: [newInvoice, ...(prev.saasInvoices || [])]
    }));

    setUpgradeTargetPlan(null);
    setSaasReceiptModal(newInvoice);
    showToast(`Plano ${planObj.name} ativado com sucesso para ${activeStore.name}!`);
  };

  const handleResetStoreOperations = () => {
    const sid = activeStore.id;
    setDb((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.storeId !== sid),
      movements: prev.movements.filter((m) => m.storeId !== sid),
      sales: prev.sales.filter((sa) => sa.storeId !== sid),
      purchaseOrders: (prev.purchaseOrders || []).filter((po) => po.storeId !== sid)
    }));
    setShowResetStoreConfirm(false);
    showToast('Estoque, vendas e Kardex desta loja foram zerados.');
  };

  const handleExportStoreBackup = () => {
    const backupPayload = {
      exportedAt: new Date().toISOString(),
      store: activeStore,
      ...storeData
    };
    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_${activeStore.name.toLowerCase().replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON da loja exportado!');
  };

  // ==========================================================================
  // ECRÃ 1: PORTAL DE AUTENTICAÇÃO & CRIAÇÃO DE NOVA LOJA (MULTI-TENANT)
  // ==========================================================================

  if (!activeStore || !activeUser) {
    if (showSalesLanding) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 px-6 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold">
                  <Package className="w-5 h-5" />
                </div>
                <span className="text-lg font-extrabold text-white">StockFlow Pro</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowSalesLanding(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition"
                >
                  Já sou cliente • Entrar
                </button>
                <button
                  onClick={() => {
                    setAuthMode('register');
                    setShowSalesLanding(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition"
                >
                  Ativar Licença / Testar Grátis
                </button>
              </div>
            </div>
          </header>

          <section className="max-w-5xl mx-auto px-6 py-16 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <Rocket className="w-3.5 h-3.5" />
              Sistema SaaS Completo • Pronto para Farmácias, Minimercados e Lojas
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Controle Total de Estoque, PDV Rápido e Pagamentos em um Só Lugar.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Abandone planilhas desatualizadas e evite furos no caixa. Gerencie produtos, Kardex auditável, fornecedores e receba via M-Pesa, e-Mola, Bancos ou PayPal.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => {
                  setAuthMode('register');
                  setShowSalesLanding(false);
                }}
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/20 transition"
              >
                Criar Minha Loja Agora →
              </button>
              <button
                onClick={() => handleQuickDemoLogin('store-farmacia-maputo')}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-sm transition"
              >
                Ver Demonstração ao Vivo (1 Clique)
              </button>
            </div>
          </section>

          <section className="max-w-6xl mx-auto px-6 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.values(SAAS_PLANS).map((pl) => (
                <div
                  key={pl.name}
                  className={`rounded-2xl p-6 border flex flex-col justify-between ${
                    pl.name === 'Pro'
                      ? 'bg-slate-900 border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'bg-slate-900/60 border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white">{pl.name}</h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                        {pl.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">{pl.description}</p>
                    <div className="mt-5 text-3xl font-extrabold text-white">
                      {formatMoney(pl.priceMT, 'MT')}
                      <span className="text-xs font-normal text-slate-400">/mês</span>
                    </div>
                    <ul className="mt-6 space-y-2.5 text-xs text-slate-300">
                      {pl.features.map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => {
                      setAuthMode('register');
                      setShowSalesLanding(false);
                    }}
                    className="mt-8 w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition"
                  >
                    Começar com Plano {pl.name}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        )}

        <div className="lg:w-5/12 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold shadow-lg shadow-emerald-500/20">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white">
                  StockFlow
                </span>
                <span className="ml-1.5 text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Pro SaaS
                </span>
              </div>
            </div>

            <h1 className="mt-10 text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Gestão de Estoque &amp; PDV Multi-Loja em Tempo Real.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Cada loja opera no seu próprio ambiente isolado (<em>Multi-Tenant</em>) com catálogo de produtos, Kardex auditável, frente de caixa rápida e reposição inteligente.
            </p>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowSalesLanding(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition"
              >
                <Rocket className="w-3.5 h-3.5" />
                Ver Página de Vendas &amp; Planos (Preview Hotmart)
              </button>
            </div>

            <div className="mt-6 bg-slate-950/60 border border-slate-800 rounded-2xl p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Acesso Rápido Demo (1 Clique)
              </div>
              <div className="space-y-2.5">
                {db.stores.map((st) => {
                  const admin = db.users.find(
                    (u) => u.storeId === st.id && u.role === 'Administrador'
                  );
                  const prodCount = db.products.filter((p) => p.storeId === st.id).length;
                  return (
                    <button
                      key={st.id}
                      onClick={() => handleQuickDemoLogin(st.id)}
                      className="w-full text-left p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 transition flex items-center justify-between group"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="text-sm font-bold text-white group-hover:text-emerald-300 transition truncate">
                          {st.name}
                        </div>
                        <div className="text-xs text-slate-400 truncate">
                          {st.segment} • {prodCount} SKUs • Plano {st.plan}
                        </div>
                        {admin && (
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Admin: {admin.email}
                          </div>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Isolamento rigoroso por Tenant
            </span>
            <span>LocalStorage Persistente</span>
          </div>
        </div>

        <div className="lg:w-7/12 bg-slate-50 text-slate-900 p-6 sm:p-12 flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-xl">
            <div className="grid grid-cols-2 p-1 bg-slate-200/80 rounded-xl mb-8">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-2.5 text-sm font-bold rounded-lg transition ${
                  authMode === 'login'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Entrar na Minha Loja
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`py-2.5 text-sm font-bold rounded-lg transition ${
                  authMode === 'register'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                + Criar Nova Loja Independente
              </button>
            </div>

            {authMode === 'login' ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900">Aceder ao Painel</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Introduza as credenciais da sua loja para aceder ao estoque e PDV.
                </p>

                {loginError && (
                  <div className="mt-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      E-mail do Utilizador
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="ex: helena@vidasaude.co.mz"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Palavra-passe
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="•••••••• (Demo: 123)"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm shadow-emerald-600/20 transition"
                  >
                    Entrar no Sistema
                  </button>
                </form>

                <div className="mt-6 pt-5 border-t border-slate-100 text-xs text-slate-500">
                  <div className="font-semibold text-slate-700 mb-1.5">
                    Contas de teste disponíveis (senha: <code className="bg-slate-100 px-1.5 py-0.5 rounded">123</code>):
                  </div>
                  <ul className="space-y-1">
                    {db.users.slice(0, 4).map((u) => {
                      const st = db.stores.find((s) => s.id === u.storeId);
                      return (
                        <li key={u.id} className="flex justify-between">
                          <span>{u.email}</span>
                          <span className="text-slate-400">
                            {u.role} ({st?.name.split('-')[0].trim()})
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900">
                  Registar Nova Loja (Tenant)
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Crie um ambiente exclusivo e independente para a sua empresa em segundos.
                </p>

                <form onSubmit={handleRegisterNewStore} className="mt-6 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 border-b border-slate-100 pb-1">
                    1. Dados da Empresa / Loja
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Nome da Loja *
                      </label>
                      <input
                        name="storeName"
                        required
                        placeholder="Ex: Minimercado Boa Esperança"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        NUIT / NIF
                      </label>
                      <input
                        name="nuit"
                        placeholder="Ex: 401234567"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Setor / Segmento
                      </label>
                      <input
                        name="segment"
                        placeholder="Ex: Supermercado, Ferragens, Moda..."
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Telefone da Loja
                      </label>
                      <input
                        name="phone"
                        placeholder="+258 84 000 0000"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Endereço Físico
                    </label>
                    <input
                      name="address"
                      placeholder="Av. Eduardo Mondlane, Maputo"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Moeda Padrão da Loja
                      </label>
                      <select
                        name="currency"
                        defaultValue="MT"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                      >
                        {Object.values(CURRENCIES).map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Plano SaaS Inicial
                      </label>
                      <select
                        name="plan"
                        defaultValue="Starter"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                      >
                        {Object.values(SAAS_PLANS).map((pl) => (
                          <option key={pl.name} value={pl.name}>
                            {pl.name} ({pl.maxSkus >= 99999 ? 'Ilimitado' : `${pl.maxSkus} SKUs`})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200">
                    <label className="block text-xs font-bold text-amber-900 mb-1 flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-amber-700" />
                      Chave de Licença Hotmart (Opcional)
                    </label>
                    <input
                      name="hotmartLicense"
                      placeholder="Ex: HOTMART-PRO-2026 (Ativa o plano pago automaticamente)"
                      className="w-full px-3 py-1.5 text-xs font-mono uppercase rounded-lg border border-amber-300 bg-white"
                    />
                    <p className="text-[11px] text-amber-800 mt-1">
                      Compradores da Hotmart recebem uma chave por e-mail para liberar o plano Pro/Enterprise imediato.
                    </p>
                  </div>

                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 border-b border-slate-100 pb-1 pt-2">
                    2. Utilizador Administrador da Loja
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nome Completo do Administrador *
                    </label>
                    <input
                      name="adminName"
                      required
                      placeholder="Ex: João Machava"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        E-mail de Acesso *
                      </label>
                      <input
                        name="adminEmail"
                        type="email"
                        required
                        placeholder="joao@minhaloja.co.mz"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Palavra-passe *
                      </label>
                      <input
                        name="adminPassword"
                        type="password"
                        required
                        placeholder="Crie uma senha"
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition mt-2"
                  >
                    Criar Loja Independente &amp; Entrar
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // ECRÃ 2: APLICAÇÃO SAAS LOGADA (ISOLADA PARA activeStore)
  // ==========================================================================

  const currency = activeStore.currency || 'MT';

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Executivo', icon: LayoutDashboard },
    {
      id: 'products',
      label: 'Catálogo & Estoque',
      icon: Package,
      badge: storeData.products.length
    },
    {
      id: 'movements',
      label: 'Movimentações (Kardex)',
      icon: ArrowLeftRight
    },
    {
      id: 'pos',
      label: 'PDV / Frente de Caixa',
      icon: ShoppingCart,
      highlight: true
    },
    {
      id: 'suppliers',
      label: 'Fornecedores & Reposição',
      icon: Truck,
      badge: kpis.criticalCount > 0 ? `${kpis.criticalCount} alertas` : null,
      badgeAlert: kpis.criticalCount > 0
    },
    {
      id: 'team',
      label: 'Equipa da Loja',
      icon: Users,
      badge: storeData.users.length
    },
    {
      id: 'settings',
      label: 'Configurações & Plano',
      icon: Settings
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border text-white text-sm font-medium ${
            toast.type === 'error'
              ? 'bg-rose-900 border-rose-700'
              : 'bg-slate-900 border-slate-700'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-68 bg-slate-900 text-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-extrabold">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-white tracking-tight">StockFlow</span>
                <span className="ml-1 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  Pro
                </span>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4">
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                <Store className="w-3.5 h-3.5" />
                <span>Loja Ativa (Isolada)</span>
              </div>
              <div className="font-bold text-sm text-white mt-1 truncate" title={activeStore.name}>
                {activeStore.name}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 flex items-center justify-between">
                <span>NUIT: {activeStore.nuit}</span>
                <span className="px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-semibold">
                  {activeStore.plan}
                </span>
              </div>
            </div>
          </div>

          <nav className="px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : item.highlight
                      ? 'text-emerald-300 hover:bg-slate-800'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge !== null && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.badgeAlert
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <div className="flex items-center gap-2.5 px-2 py-1">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
              {activeUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-white truncate">{activeUser.name}</div>
              <div className="text-[11px] text-slate-400 truncate">{activeUser.role}</div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-rose-950/80 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-800 text-xs font-semibold transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            Trocar de Loja / Terminar Sessão
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {kpis.criticalCount > 0 && (
              <button
                onClick={() => setActiveTab('suppliers')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                {kpis.criticalCount} {kpis.criticalCount === 1 ? 'alerta de stock' : 'alertas de stock'}
              </button>
            )}

            <button
              onClick={() => setActiveTab('pos')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Abrir PDV</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Valor em Estoque (Custo)
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                      <Package className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-slate-900">
                    {formatMoney(kpis.totalCostValue, currency)}
                  </div>
                  <div className="mt-1.5 text-xs text-emerald-600 font-medium">
                    Potencial venda: {formatMoney(kpis.totalSaleValue, currency)}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Faturamento &amp; Lucro
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-slate-900">
                    {formatMoney(kpis.totalRevenue, currency)}
                  </div>
                  <div className="mt-1.5 text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Lucro estimado: {formatMoney(kpis.totalProfit, currency)} ({kpis.salesCount} vendas)
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      SKUs &amp; Unidades Físicas
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-slate-900">
                    {kpis.totalSkus} <span className="text-sm font-medium text-slate-500">SKUs</span>
                  </div>
                  <div className="mt-1.5 text-xs text-slate-500">
                    Total físico: <strong className="text-slate-700">{kpis.totalUnits}</strong> unidades armazenadas
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Alertas Críticos
                    </span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        kpis.criticalCount > 0
                          ? 'bg-amber-50 text-amber-600'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-slate-900">
                    {kpis.criticalCount}
                  </div>
                  <div className="mt-1.5 text-xs text-slate-500 flex items-center justify-between">
                    <span>
                      {kpis.outOfStockItems.length} esgotados • {kpis.lowStockItems.length} baixos
                    </span>
                    {kpis.criticalCount > 0 && (
                      <button
                        onClick={() => setActiveTab('suppliers')}
                        className="text-indigo-600 font-bold hover:underline"
                      >
                        Repor →
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Fluxo Físico (Entradas vs. Saídas)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Volume acumulado registado no Kardex desta loja
                    </p>
                  </div>

                  <div className="my-6 space-y-5">
                    {(() => {
                      const maxFlow = Math.max(kpis.totalEntriesQty, kpis.totalExitsQty, 1);
                      const entryPct = Math.round((kpis.totalEntriesQty / maxFlow) * 100);
                      const exitPct = Math.round((kpis.totalExitsQty / maxFlow) * 100);
                      return (
                        <>
                          <div>
                            <div className="flex justify-between text-xs font-semibold mb-1.5">
                              <span className="text-emerald-700 flex items-center gap-1">
                                <ArrowDownRight className="w-4 h-4" />
                                Entradas de Mercadoria
                              </span>
                              <span className="text-slate-900">{kpis.totalEntriesQty} un.</span>
                            </div>
                            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                                style={{ width: `${entryPct}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-semibold mb-1.5">
                              <span className="text-indigo-700 flex items-center gap-1">
                                <ArrowUpRight className="w-4 h-4" />
                                Saídas &amp; Vendas PDV
                              </span>
                              <span className="text-slate-900">{kpis.totalExitsQty} un.</span>
                            </div>
                            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                                style={{ width: `${exitPct}%` }}
                              />
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  <button
                    onClick={() => setActiveTab('movements')}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition"
                  >
                    Abrir Histórico Completo (Kardex)
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Produtos Mais Vendidos
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ranking por receita gerada no PDV
                    </p>
                  </div>

                  <div className="my-4 space-y-3 flex-1">
                    {kpis.topProducts.length === 0 ? (
                      <div className="text-xs text-slate-400 text-center py-10">
                        Nenhuma venda registada ainda nesta loja.
                      </div>
                    ) : (
                      kpis.topProducts.map((tp, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                        >
                          <div className="min-w-0 pr-2">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {idx + 1}. {tp.name}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {tp.qty} unidades vendidas
                            </div>
                          </div>
                          <span className="text-xs font-extrabold text-emerald-700 whitespace-nowrap">
                            {formatMoney(tp.revenue, currency)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <button
                    onClick={() => setActiveTab('products')}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold transition"
                  >
                    Gerir Catálogo de Produtos
                  </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">Auditoria Recente</h3>
                      <p className="text-xs text-slate-500">Últimas operações na loja</p>
                    </div>
                  </div>

                  <div className="space-y-3 flex-1 overflow-y-auto max-h-64 pr-1">
                    {storeData.movements.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-10">
                        Sem movimentações registadas.
                      </p>
                    ) : (
                      storeData.movements.slice(0, 6).map((mov) => {
                        const prod = storeData.products.find((p) => p.id === mov.productId);
                        const isEntry = mov.type === 'ENTRADA';
                        return (
                          <div
                            key={mov.id}
                            className="flex items-start gap-2.5 pb-3 border-b border-slate-100 last:border-0"
                          >
                            <span
                              className={`mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                isEntry
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {isEntry ? `+${mov.quantity}` : `-${mov.quantity}`}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-semibold text-slate-800 truncate">
                                {prod?.name || 'Produto'}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {mov.reason}
                              </div>
                              <div className="text-[10px] text-slate-400 mt-0.5">
                                {mov.userName} • {mov.createdAt}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">
                    Catálogo de Produtos ({storeData.products.length} SKUs)
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Gestão independente de artigos, margens de lucro, lotes e níveis mínimos.
                  </p>
                </div>
                <button
                  onClick={openNewProductModal}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition"
                >
                  <Plus className="w-4 h-4" />
                  Novo Produto
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Pesquisar por nome, código SKU ou lote..."
                    className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white text-slate-700"
                  >
                    {categoriesList.map((cat) => (
                      <option key={cat} value={cat}>
                        Categoria: {cat}
                      </option>
                    ))}
                  </select>

                  {['Todos', 'Normal', 'Baixo', 'Esgotado'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setProductStatusFilter(st)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition ${
                        productStatusFilter === st
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-4">SKU / Artigo</th>
                        <th className="py-3.5 px-4">Categoria</th>
                        <th className="py-3.5 px-4">Custo / Venda</th>
                        <th className="py-3.5 px-4">Margem</th>
                        <th className="py-3.5 px-4">Estoque Atual</th>
                        <th className="py-3.5 px-4">Estado</th>
                        <th className="py-3.5 px-4 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-slate-500">
                            Nenhum produto encontrado nesta loja com os filtros atuais.
                          </td>
                        </tr>
                      ) : (
                        filteredProducts.map((prod) => {
                          const marginPct =
                            prod.costPrice > 0
                              ? Math.round(
                                  ((prod.salePrice - prod.costPrice) / prod.costPrice) * 100
                                )
                              : 100;
                          const isOut = prod.stock <= 0;
                          const isLow = prod.stock > 0 && prod.stock <= prod.minStock;

                          return (
                            <tr key={prod.id} className="hover:bg-slate-50/80 transition">
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                                    {prod.sku}
                                  </span>
                                  {prod.batch && (
                                    <span className="text-[11px] text-slate-400">
                                      Lote: {prod.batch}
                                    </span>
                                  )}
                                </div>
                                <div className="font-semibold text-slate-900 mt-1">
                                  {prod.name}
                                </div>
                                {prod.expiryDate && (
                                  <div className="text-[11px] text-slate-400">
                                    Validade: {prod.expiryDate}
                                  </div>
                                )}
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="text-xs font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                                  {prod.category}
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="text-xs text-slate-500">
                                  Custo: {formatMoney(prod.costPrice, currency)}
                                </div>
                                <div className="font-bold text-slate-900">
                                  Venda: {formatMoney(prod.salePrice, currency)}
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                                  +{marginPct}%
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="font-extrabold text-slate-900">
                                  {prod.stock} {prod.unit}
                                </div>
                                <div className="text-[11px] text-slate-400">
                                  Mín: {prod.minStock} {prod.unit}
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                {isOut ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                                    Esgotado
                                  </span>
                                ) : isLow ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                    Estoque Baixo
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Normal
                                  </span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-right">
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    onClick={() => setLabelModalProduct(prod)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
                                    title="Etiqueta / Ficha Técnica"
                                  >
                                    <Barcode className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => openEditProductModal(prod)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                                    title="Editar Produto"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteProduct(prod)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                    title="Eliminar Produto"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'movements' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">
                    Histórico de Movimentações (Kardex)
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Rastreabilidade total de entradas de compra, saídas de venda, perdas e ajustes.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setMovementFormType('ENTRADA');
                      setShowMovementModal(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
                  >
                    <ArrowDownRight className="w-4 h-4" />
                    Registar Entrada
                  </button>
                  <button
                    onClick={() => {
                      setMovementFormType('SAIDA');
                      setShowMovementModal(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    Registar Saída / Perda
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {[
                  { id: 'TODOS', label: 'Todas as Movimentações' },
                  { id: 'ENTRADA', label: 'Apenas Entradas (+)' },
                  { id: 'SAIDA', label: 'Apenas Saídas (-)' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setMovementTypeFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                      movementTypeFilter === tab.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        <th className="py-3.5 px-4">Data / Hora</th>
                        <th className="py-3.5 px-4">Tipo</th>
                        <th className="py-3.5 px-4">Produto</th>
                        <th className="py-3.5 px-4">Qtd.</th>
                        <th className="py-3.5 px-4">Saldo (Ant. → Novo)</th>
                        <th className="py-3.5 px-4">Motivo / Documento</th>
                        <th className="py-3.5 px-4">Responsável</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {storeData.movements
                        .filter(
                          (m) =>
                            movementTypeFilter === 'TODOS' || m.type === movementTypeFilter
                        )
                        .map((mov) => {
                          const prod = storeData.products.find(
                            (p) => p.id === mov.productId
                          );
                          const isEntry = mov.type === 'ENTRADA';
                          return (
                            <tr key={mov.id} className="hover:bg-slate-50/70">
                              <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                                {mov.createdAt}
                              </td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                    isEntry
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-amber-50 text-amber-700'
                                  }`}
                                >
                                  {isEntry ? 'ENTRADA' : 'SAÍDA'}
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="font-semibold text-slate-900">
                                  {prod?.name || 'Artigo Removido'}
                                </div>
                                <div className="text-[11px] font-mono text-slate-400">
                                  {prod?.sku}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 font-extrabold text-slate-900">
                                {isEntry ? `+${mov.quantity}` : `-${mov.quantity}`}{' '}
                                {prod?.unit || 'un'}
                              </td>
                              <td className="py-3.5 px-4 text-xs font-mono text-slate-600">
                                {mov.prevStock} →{' '}
                                <strong className="text-slate-900">{mov.newStock}</strong>
                              </td>
                              <td className="py-3.5 px-4 text-xs text-slate-700">
                                {mov.reason}
                              </td>
                              <td className="py-3.5 px-4 text-xs text-slate-500">
                                {mov.userName}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pos' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={posSearch}
                      onChange={(e) => setPosSearch(e.target.value)}
                      placeholder="Bipar código de barras SKU ou digitar nome do artigo..."
                      className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
                  {storeData.products
                    .filter((p) => {
                      const q = posSearch.toLowerCase();
                      return (
                        !q ||
                        p.name.toLowerCase().includes(q) ||
                        p.sku.toLowerCase().includes(q)
                      );
                    })
                    .map((prod) => {
                      const outOfStock =
                        activeStore.blockOutOfStockSale !== false && prod.stock <= 0;
                      return (
                        <button
                          key={prod.id}
                          disabled={outOfStock}
                          onClick={() => addToPosCart(prod)}
                          className={`text-left p-4 rounded-2xl border transition flex flex-col justify-between ${
                            outOfStock
                              ? 'bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed'
                              : 'bg-white border-slate-200 hover:border-emerald-500 hover:shadow-sm'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-bold text-slate-500">
                                {prod.sku}
                              </span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  prod.stock <= 0
                                    ? 'bg-rose-100 text-rose-700'
                                    : prod.stock <= prod.minStock
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-emerald-50 text-emerald-700'
                                }`}
                              >
                                {prod.stock <= 0
                                  ? 'Sem Stock'
                                  : `${prod.stock} ${prod.unit}`}
                              </span>
                            </div>
                            <div className="font-bold text-sm text-slate-900 mt-1.5 line-clamp-2">
                              {prod.name}
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-base font-extrabold text-emerald-700">
                              {formatMoney(prod.salePrice, currency)}
                            </span>
                            {!outOfStock && (
                              <span className="text-xs font-bold text-indigo-600 flex items-center gap-1">
                                <Plus className="w-3.5 h-3.5" /> Adicionar
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <ShoppingCart className="w-5 h-5 text-emerald-600" />
                      <h3 className="font-bold text-slate-900">Carrinho de Venda</h3>
                    </div>
                    {posCart.length > 0 && (
                      <button
                        onClick={() => setPosCart([])}
                        className="text-xs text-rose-600 font-semibold hover:underline"
                      >
                        Limpar
                      </button>
                    )}
                  </div>

                  <div className="mt-3">
                    <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                      Cliente / Utente
                    </label>
                    <input
                      type="text"
                      value={posCustomerName}
                      onChange={(e) => setPosCustomerName(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                    />
                  </div>

                  <div className="mt-3 space-y-2 max-h-48 overflow-y-auto pr-1">
                    {posCart.length === 0 ? (
                      <div className="py-8 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                        Clique nos produtos ao lado para adicionar ao talão.
                      </div>
                    ) : (
                      posCart.map((item) => (
                        <div
                          key={item.productId}
                          className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold text-slate-900 truncate">
                              {item.name}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              {formatMoney(item.price, currency)} × {item.qty}
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => updatePosCartQty(item.productId, -1)}
                              className="w-6 h-6 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updatePosCartQty(item.productId, 1)}
                              className="w-6 h-6 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-xs font-extrabold text-slate-900 min-w-[72px] text-right">
                            {formatMoney(item.price * item.qty, currency)}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Desconto ({currency})
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={posDiscount}
                        onChange={(e) => setPosDiscount(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Valor Recebido ({currency})
                      </label>
                      <input
                        type="number"
                        min="0"
                        placeholder={posTotals.total.toFixed(2)}
                        value={posAmountPaid}
                        onChange={(e) => setPosAmountPaid(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[11px] font-semibold text-slate-600">
                        Meio de Pagamento da Loja ({activePaymentMethods.length} ativos)
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('settings');
                          setSettingsSubTab('payments');
                        }}
                        className="text-[11px] font-bold text-indigo-600 hover:underline"
                      >
                        + Gerir contas
                      </button>
                    </div>

                    {activePaymentMethods.length === 0 ? (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                        Nenhum meio de pagamento ativo. Vá a{' '}
                        <strong>Configurações &gt; Meios de Pagamento</strong> para ativar.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-1.5 max-h-32 overflow-y-auto pr-0.5">
                        {activePaymentMethods.map((pm) => {
                          const active = selectedPaymentMethodObj?.id === pm.id;
                          const Icon =
                            pm.category === 'Carteira Móvel'
                              ? Smartphone
                              : pm.category === 'Bancário'
                              ? Landmark
                              : pm.category === 'PayPal'
                              ? Globe
                              : Banknote;

                          return (
                            <button
                              key={pm.id}
                              type="button"
                              onClick={() => setSelectedPaymentMethodId(pm.id)}
                              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[11px] font-bold border text-left transition ${
                                active
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <Icon
                                className={`w-3.5 h-3.5 shrink-0 ${
                                  active
                                    ? 'text-emerald-400'
                                    : pm.category === 'Carteira Móvel'
                                    ? 'text-rose-500'
                                    : pm.category === 'PayPal'
                                    ? 'text-blue-600'
                                    : 'text-slate-500'
                                }`}
                              />
                              <div className="min-w-0 flex-1">
                                <div className="truncate">{pm.label}</div>
                                <div
                                  className={`text-[9px] truncate ${
                                    active ? 'text-slate-300' : 'text-slate-400'
                                  }`}
                                >
                                  {pm.provider}
                                  {pm.feePercent > 0 ? ` (+${pm.feePercent}%)` : ''}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {selectedPaymentMethodObj &&
                    selectedPaymentMethodObj.provider !== 'Numerário (Caixa)' && (
                      <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200/80 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                              Dados para Recebimento ({selectedPaymentMethodObj.provider})
                            </div>
                            <div className="text-xs font-extrabold text-slate-900 mt-0.5 select-all">
                              {selectedPaymentMethodObj.accountNumber}
                            </div>
                            <div className="text-[11px] text-slate-600 truncate">
                              Titular: {selectedPaymentMethodObj.accountHolder}
                            </div>
                            {selectedPaymentMethodObj.nibOrCode && (
                              <div className="text-[11px] font-mono text-indigo-900 mt-0.5 select-all">
                                {selectedPaymentMethodObj.nibOrCode}
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(
                                selectedPaymentMethodObj.nibOrCode ||
                                  selectedPaymentMethodObj.accountNumber
                              );
                              showToast('Dados de pagamento copiados!');
                            }}
                            className="p-1.5 rounded-lg bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-100 shrink-0"
                            title="Copiar número / NIB"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <input
                          type="text"
                          value={posTransactionRef}
                          onChange={(e) => setPosTransactionRef(e.target.value)}
                          placeholder="Nº Comprovativo / ID Transação M-Pesa, Banco ou PayPal..."
                          className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-indigo-200 bg-white focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    )}

                  <div className="bg-slate-50 rounded-xl p-3 space-y-1 text-xs">
                    <div className="flex justify-between text-slate-500">
                      <span>Subtotal:</span>
                      <span>{formatMoney(posTotals.subtotal, currency)}</span>
                    </div>
                    {posTotals.discount > 0 && (
                      <div className="flex justify-between text-rose-600">
                        <span>Desconto:</span>
                        <span>-{formatMoney(posTotals.discount, currency)}</span>
                      </div>
                    )}
                    {posTotals.feeAmount > 0 && (
                      <div className="flex justify-between text-amber-700">
                        <span>Taxa {selectedPaymentMethodObj?.provider} ({posTotals.feePct}%):</span>
                        <span>+{formatMoney(posTotals.feeAmount, currency)}</span>
                      </div>
                    )}
                    {posTotals.vatRate > 0 && (
                      <div className="flex justify-between text-slate-500">
                        <span>
                          IVA ({posTotals.vatRate}%{' '}
                          {posTotals.includeVat ? 'incluído' : 'acrescido'}):
                        </span>
                        <span>{formatMoney(posTotals.vatAmount, currency)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1 border-t border-slate-200">
                      <span>TOTAL A PAGAR:</span>
                      <span className="text-emerald-700">
                        {formatMoney(posTotals.total, currency)}
                      </span>
                    </div>
                    {posTotals.change > 0 && (
                      <div className="flex justify-between text-xs font-bold text-indigo-600 pt-0.5">
                        <span>Troco a devolver:</span>
                        <span>{formatMoney(posTotals.change, currency)}</span>
                      </div>
                    )}
                  </div>

                  <button
                    disabled={posCart.length === 0 || !selectedPaymentMethodObj}
                    onClick={handleCompletePosSale}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-sm shadow-sm transition flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Finalizar Venda &amp; Emitir Talão
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'suppliers' && (
            <div className="space-y-8">
              <div className="bg-white rounded-2xl border border-amber-200/90 p-6 shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Sugestão Inteligente de Reposição ({kpis.criticalCount} artigos críticos)
                      </h2>
                      <p className="text-xs text-slate-500">
                        Artigos abaixo do estoque mínimo ou esgotados prontos para pedido em 1 clique.
                      </p>
                    </div>
                  </div>
                </div>

                {kpis.criticalCount === 0 ? (
                  <div className="p-6 rounded-xl bg-emerald-50/70 border border-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Excelente! Todos os produtos da loja estão acima do nível mínimo de segurança.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                          <th className="py-2.5 px-3">Artigo</th>
                          <th className="py-2.5 px-3">Fornecedor</th>
                          <th className="py-2.5 px-3">Atual / Mínimo</th>
                          <th className="py-2.5 px-3">Sugestão Compra</th>
                          <th className="py-2.5 px-3 text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[...kpis.outOfStockItems, ...kpis.lowStockItems].map((prod) => {
                          const sup = storeData.suppliers.find(
                            (s) => s.id === prod.supplierId
                          );
                          const suggestedQty = Math.max(prod.minStock * 2 - prod.stock, 10);
                          return (
                            <tr key={prod.id}>
                              <td className="py-3 px-3">
                                <div className="font-bold text-slate-900">{prod.name}</div>
                                <div className="text-[11px] font-mono text-slate-400">
                                  {prod.sku}
                                </div>
                              </td>
                              <td className="py-3 px-3 text-xs text-slate-600">
                                {sup?.company || 'Fornecedor Geral'}
                              </td>
                              <td className="py-3 px-3 text-xs">
                                <span className="font-bold text-rose-600">{prod.stock}</span> /{' '}
                                {prod.minStock} {prod.unit}
                              </td>
                              <td className="py-3 px-3 text-xs font-bold text-slate-800">
                                +{suggestedQty} {prod.unit} (
                                {formatMoney(suggestedQty * prod.costPrice, currency)})
                              </td>
                              <td className="py-3 px-3 text-right">
                                <button
                                  onClick={() => handleCreateReplenishmentOrder(prod)}
                                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition"
                                >
                                  Gerar Ordem Compra
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {storeData.purchaseOrders.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                  <h3 className="text-base font-bold text-slate-900 mb-4">
                    Ordens de Reposição Emitidas
                  </h3>
                  <div className="space-y-2.5">
                    {storeData.purchaseOrders.map((po) => {
                      const sup = storeData.suppliers.find((s) => s.id === po.supplierId);
                      return (
                        <div
                          key={po.id}
                          className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-slate-900">
                                {po.id}
                              </span>
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  po.status === 'Recebida'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {po.status}
                              </span>
                            </div>
                            <div className="text-xs font-semibold text-slate-800 mt-1">
                              {po.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                            </div>
                            <div className="text-[11px] text-slate-500">
                              Fornecedor: {sup?.company || 'N/D'} • Custo Total:{' '}
                              {formatMoney(po.totalCost, currency)}
                            </div>
                          </div>

                          {po.status === 'Pendente' && (
                            <button
                              onClick={() => handleReceivePurchaseOrder(po)}
                              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition self-start sm:self-center"
                            >
                              Confirmar Receção no Estoque
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Fornecedores Registados ({storeData.suppliers.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Base independente de parceiros comerciais desta loja.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowSupplierModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                  >
                    <Plus className="w-4 h-4" />
                    Novo Fornecedor
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {storeData.suppliers.map((sup) => (
                    <div
                      key={sup.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-slate-900">{sup.company}</h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Contacto: {sup.contact || '—'} • NUIT: {sup.nuit || '—'}
                          </p>
                        </div>
                        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                          Prazo: {sup.leadTimeDays} dias
                        </span>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <span>{sup.phone}</span>
                        <span>{sup.email}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl font-bold text-slate-900">
                    Equipa &amp; Utilizadores de {activeStore.name}
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cada utilizador tem acesso restrito exclusivamente aos dados desta loja.
                  </p>
                </div>
                <button
                  onClick={() => setShowUserModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  Adicionar Membro
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase text-slate-500">
                      <th className="py-3.5 px-5">Utilizador</th>
                      <th className="py-3.5 px-4">Função / Perfil</th>
                      <th className="py-3.5 px-4">Estado</th>
                      <th className="py-3.5 px-5 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {storeData.users.map((usr) => (
                      <tr key={usr.id}>
                        <td className="py-3.5 px-5">
                          <div className="font-bold text-slate-900">
                            {usr.name}{' '}
                            {usr.id === activeUser.id && (
                              <span className="text-[11px] text-emerald-600 font-semibold">
                                (Você)
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500">{usr.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                            {usr.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          {usr.active ? (
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                              Ativo
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full">
                              Desativado
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          {usr.id !== activeUser.id && (
                            <button
                              onClick={() => handleToggleUserStatus(usr)}
                              className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                            >
                              {usr.active ? 'Desativar' : 'Reativar'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-1.5 shadow-xs flex flex-wrap gap-1.5">
                {[
                  { id: 'general', label: 'Dados Cadastrais & Fiscal (IVA)', icon: Building2 },
                  {
                    id: 'payments',
                    label: `Meios de Pagamento (${storeData.paymentMethods.length})`,
                    icon: Wallet
                  },
                  {
                    id: 'plans',
                    label: `Plano SaaS (${activeStore.plan})`,
                    icon: Sparkles
                  },
                  {
                    id: 'hotmart',
                    label: 'Licenças Hotmart (Admin)',
                    icon: KeyRound
                  },
                  { id: 'backup', label: 'Backup & Segurança', icon: ShieldCheck }
                ].map((sub) => {
                  const Icon = sub.icon;
                  const active = settingsSubTab === sub.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setSettingsSubTab(sub.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
                        active
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>

              {settingsSubTab === 'general' && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                  <div className="pb-4 border-b border-slate-100">
                    <h2 className="text-base font-bold text-slate-900">
                      Identidade da Loja, Moeda &amp; Parâmetros Fiscais
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Qualquer alteração feita aqui atualiza imediatamente o PDV, etiquetas, talões e relatórios desta loja.
                    </p>
                  </div>

                  <form onSubmit={handleUpdateStoreSettings} className="mt-5 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nome Comercial da Loja *
                        </label>
                        <input
                          name="name"
                          required
                          defaultValue={activeStore.name}
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          NUIT / NIF Fiscal
                        </label>
                        <input
                          name="nuit"
                          defaultValue={activeStore.nuit}
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Segmento de Negócio
                        </label>
                        <input
                          name="segment"
                          defaultValue={activeStore.segment}
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          E-mail Oficial da Loja
                        </label>
                        <input
                          name="email"
                          type="email"
                          defaultValue={activeStore.email || ''}
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Telefone / WhatsApp
                        </label>
                        <input
                          name="phone"
                          defaultValue={activeStore.phone}
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Endereço Físico Completo (Exibido no cabeçalho do talão)
                      </label>
                      <input
                        name="address"
                        defaultValue={activeStore.address}
                        className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                      />
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
                        Configurações Fiscais, Moeda e Operação PDV
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Moeda Principal da Loja
                          </label>
                          <select
                            name="currency"
                            defaultValue={activeStore.currency}
                            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                          >
                            {Object.values(CURRENCIES).map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Taxa de IVA (%) — Ex: 16% MZ ou 0%
                          </label>
                          <input
                            name="vatRate"
                            type="number"
                            step="0.1"
                            min="0"
                            max="50"
                            defaultValue={activeStore.vatRate ?? 16}
                            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Regime de Cálculo do IVA
                          </label>
                          <select
                            name="includeVatInPrice"
                            defaultValue={
                              activeStore.includeVatInPrice !== false ? 'true' : 'false'
                            }
                            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                          >
                            <option value="true">IVA já incluído nos preços</option>
                            <option value="false">Acrescentar IVA no checkout</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Prefixo Automático de SKU
                          </label>
                          <input
                            name="skuPrefix"
                            maxLength={5}
                            defaultValue={activeStore.skuPrefix || 'PRD'}
                            className="w-full px-3.5 py-2 text-sm font-mono uppercase rounded-xl border border-slate-200"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Prefixo de Talão / Fatura
                          </label>
                          <input
                            name="receiptPrefix"
                            maxLength={5}
                            defaultValue={activeStore.receiptPrefix || 'VD'}
                            className="w-full px-3.5 py-2 text-sm font-mono uppercase rounded-xl border border-slate-200"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Stock Mínimo Padrão
                          </label>
                          <input
                            name="lowStockThresholdDefault"
                            type="number"
                            min="1"
                            defaultValue={activeStore.lowStockThresholdDefault || 10}
                            className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Mensagem Personalizada no Rodapé do Talão
                        </label>
                        <input
                          name="receiptFooter"
                          defaultValue={activeStore.receiptFooter || ''}
                          placeholder="Ex: Obrigado pela preferência! Trocas em até 7 dias."
                          className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                        />
                      </div>

                      <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <div>
                          <div className="text-xs font-bold text-slate-800">
                            Bloquear vendas no PDV quando estoque for zero
                          </div>
                          <div className="text-[11px] text-slate-500">
                            Impede que operadores vendam artigos esgotados evitando saldo negativo.
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          name="blockOutOfStockSale"
                          defaultChecked={activeStore.blockOutOfStockSale !== false}
                          className="w-4 h-4 accent-emerald-600 cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm"
                      >
                        Guardar Todas as Configurações
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {settingsSubTab === 'payments' && (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                      <div>
                        <h2 className="text-base font-bold text-slate-900">
                          Formas de Pagamento &amp; Contas de Recebimento
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Cadastre as carteiras móveis de Moçambique (<strong>M-Pesa, e-Mola, mKesh</strong>), contas bancárias (<strong>Millennium bim, BCI, Standard Bank, Absa, Moza</strong>) e <strong>PayPal</strong>. Todos os meios ativos aparecem automaticamente no checkout do PDV.
                        </p>
                      </div>

                      <button
                        onClick={() => openNewPaymentMethodModal('Carteira Móvel')}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm shrink-0"
                      >
                        <Plus className="w-4 h-4" />
                        Adicionar Forma de Pagamento
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase text-slate-400 mr-1">
                        Adicionar rápido:
                      </span>
                      <button
                        onClick={() => openNewPaymentMethodModal('Carteira Móvel')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        + Carteira Móvel (M-Pesa / e-Mola / mKesh)
                      </button>
                      <button
                        onClick={() => openNewPaymentMethodModal('Bancário')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold transition"
                      >
                        <Landmark className="w-3.5 h-3.5" />
                        + Conta Bancária (NIB / IBAN)
                      </button>
                      <button
                        onClick={() => openNewPaymentMethodModal('PayPal')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-bold transition"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        + PayPal
                      </button>
                      <button
                        onClick={() => openNewPaymentMethodModal('Numerário / POS')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-bold transition"
                      >
                        <Banknote className="w-3.5 h-3.5" />
                        + Numerário / POS
                      </button>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {storeData.paymentMethods.length === 0 ? (
                        <div className="col-span-2 py-12 text-center text-sm text-slate-500 border border-dashed border-slate-200 rounded-2xl">
                          Nenhuma forma de pagamento cadastrada para esta loja. Clique em &ldquo;Adicionar Forma de Pagamento&rdquo;.
                        </div>
                      ) : (
                        storeData.paymentMethods.map((pm) => {
                          const badgeStyle =
                            pm.category === 'Carteira Móvel'
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : pm.category === 'Bancário'
                              ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                              : pm.category === 'PayPal'
                              ? 'bg-sky-50 text-sky-700 border-sky-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200';

                          return (
                            <div
                              key={pm.id}
                              className={`rounded-2xl border p-5 transition flex flex-col justify-between ${
                                pm.active
                                  ? 'bg-white border-slate-200 shadow-xs'
                                  : 'bg-slate-50/80 border-slate-200/70 opacity-70'
                              }`}
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span
                                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${badgeStyle}`}
                                      >
                                        {pm.category}
                                      </span>
                                      <span className="text-xs font-bold text-slate-500">
                                        {pm.provider}
                                      </span>
                                      {pm.feePercent > 0 && (
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                                          Taxa: +{pm.feePercent}%
                                        </span>
                                      )}
                                    </div>
                                    <h3 className="font-bold text-base text-slate-900 mt-1.5">
                                      {pm.label}
                                    </h3>
                                  </div>

                                  <button
                                    onClick={() => handleTogglePaymentMethod(pm)}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${
                                      pm.active
                                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                        : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                                    }`}
                                    title="Ativar ou desativar no PDV"
                                  >
                                    {pm.active ? (
                                      <>
                                        <ToggleRight className="w-4 h-4 text-emerald-600" />
                                        Ativo
                                      </>
                                    ) : (
                                      <>
                                        <ToggleLeft className="w-4 h-4 text-slate-500" />
                                        Inativo
                                      </>
                                    )}
                                  </button>
                                </div>

                                <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">Titular:</span>
                                    <span className="font-semibold text-slate-800">
                                      {pm.accountHolder || '—'}
                                    </span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span className="text-slate-500">
                                      {pm.category === 'Carteira Móvel'
                                        ? 'Nº Celular:'
                                        : pm.category === 'PayPal'
                                        ? 'Conta PayPal:'
                                        : 'Conta / Terminal:'}
                                    </span>
                                    <span className="font-mono font-bold text-slate-900">
                                      {pm.accountNumber}
                                    </span>
                                  </div>
                                  {pm.nibOrCode && (
                                    <div className="flex justify-between">
                                      <span className="text-slate-500">
                                        {pm.category === 'Bancário'
                                          ? 'NIB / IBAN:'
                                          : 'Cód. / Link:'}
                                      </span>
                                      <span className="font-mono text-[11px] font-semibold text-indigo-700">
                                        {pm.nibOrCode}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {pm.instructions && (
                                  <p className="mt-2.5 text-[11px] text-slate-500 italic">
                                    {pm.instructions}
                                  </p>
                                )}
                              </div>

                              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                                <button
                                  onClick={() => openEditPaymentMethodModal(pm)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                  Editar
                                </button>
                                <button
                                  onClick={() => handleDeletePaymentMethod(pm)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-100 hover:bg-rose-50 text-xs font-semibold text-rose-600"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  Excluir
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'plans' && (
                <div className="space-y-6">
                  {(() => {
                    const currentPlanObj = SAAS_PLANS[activeStore.plan] || SAAS_PLANS.Starter;
                    const activePmCount = storeData.paymentMethods.filter((m) => m.active).length;

                    const calcPct = (used, max) =>
                      max >= 999 ? 15 : Math.min(Math.round((used / max) * 100), 100);

                    return (
                      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
                          <div>
                            <div className="flex items-center gap-2">
                              <h2 className="text-base font-bold text-slate-900">
                                Consumo da Assinatura — Plano {currentPlanObj.name}
                              </h2>
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                Ativo
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                              Limites aplicados em tempo real para o tenant{' '}
                              <strong>{activeStore.name}</strong>.
                            </p>
                          </div>
                          <div className="text-left sm:text-right">
                            <div className="text-lg font-extrabold text-slate-900">
                              {formatMoney(currentPlanObj.priceMT, 'MT')}
                              <span className="text-xs font-normal text-slate-500">/mês</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex justify-between text-xs font-bold mb-1.5">
                              <span className="text-slate-600">Produtos (SKUs)</span>
                              <span className="text-slate-900">
                                {storeData.products.length} /{' '}
                                {currentPlanObj.maxSkus >= 99999 ? '∞' : currentPlanObj.maxSkus}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-600 rounded-full"
                                style={{
                                  width: `${calcPct(
                                    storeData.products.length,
                                    currentPlanObj.maxSkus
                                  )}%`
                                }}
                              />
                            </div>
                          </div>

                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex justify-between text-xs font-bold mb-1.5">
                              <span className="text-slate-600">Equipa da Loja</span>
                              <span className="text-slate-900">
                                {storeData.users.length} /{' '}
                                {currentPlanObj.maxUsers >= 999 ? '∞' : currentPlanObj.maxUsers}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-indigo-600 rounded-full"
                                style={{
                                  width: `${calcPct(
                                    storeData.users.length,
                                    currentPlanObj.maxUsers
                                  )}%`
                                }}
                              />
                            </div>
                          </div>

                          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                            <div className="flex justify-between text-xs font-bold mb-1.5">
                              <span className="text-slate-600">Meios Pagamento Ativos</span>
                              <span className="text-slate-900">
                                {activePmCount} /{' '}
                                {currentPlanObj.maxPaymentMethods >= 999
                                  ? '∞'
                                  : currentPlanObj.maxPaymentMethods}
                              </span>
                            </div>
                            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-amber-500 rounded-full"
                                style={{
                                  width: `${calcPct(
                                    activePmCount,
                                    currentPlanObj.maxPaymentMethods
                                  )}%`
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {Object.values(SAAS_PLANS).map((pl) => {
                      const isCurrent = activeStore.plan === pl.name;
                      return (
                        <div
                          key={pl.name}
                          className={`rounded-2xl p-6 border flex flex-col justify-between transition ${
                            isCurrent
                              ? 'bg-emerald-50/40 border-emerald-600 ring-2 ring-emerald-500/20'
                              : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-lg text-slate-900">
                                {pl.name}
                              </span>
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                {pl.badge}
                              </span>
                            </div>

                            <p className="text-xs text-slate-500 mt-1.5">{pl.description}</p>

                            <div className="mt-4 text-2xl font-extrabold text-slate-900">
                              {formatMoney(pl.priceMT, 'MT')}
                              <span className="text-xs font-normal text-slate-500">/mês</span>
                            </div>

                            <ul className="mt-5 space-y-2.5 text-xs text-slate-700">
                              {pl.features.map((f, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.2" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <button
                            disabled={isCurrent}
                            onClick={() => setUpgradeTargetPlan(pl.name)}
                            className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-bold transition ${
                              isCurrent
                                ? 'bg-slate-200 text-slate-500 cursor-default'
                                : 'bg-slate-900 hover:bg-emerald-600 text-white shadow-xs'
                            }`}
                          >
                            {isCurrent
                              ? 'Plano Atual da Loja'
                              : `Ativar Plano ${pl.name}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                    <h3 className="text-base font-bold text-slate-900 mb-4">
                      Faturas da Subscrição StockFlow Pro
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                            <th className="py-3 px-4">Fatura</th>
                            <th className="py-3 px-4">Plano</th>
                            <th className="py-3 px-4">Meio Pagamento</th>
                            <th className="py-3 px-4">Referência</th>
                            <th className="py-3 px-4">Valor</th>
                            <th className="py-3 px-4 text-right">Recibo</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {storeData.saasInvoices.map((inv) => (
                            <tr key={inv.id}>
                              <td className="py-3 px-4 font-mono font-bold text-slate-900">
                                {inv.id}
                              </td>
                              <td className="py-3 px-4 font-semibold text-emerald-700">
                                {inv.plan}
                              </td>
                              <td className="py-3 px-4 text-slate-600">
                                {inv.paymentMethod}
                              </td>
                              <td className="py-3 px-4 font-mono text-slate-500">
                                {inv.reference}
                              </td>
                              <td className="py-3 px-4 font-bold text-slate-900">
                                {formatMoney(inv.amountMT, 'MT')}
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  onClick={() => setSaasReceiptModal(inv)}
                                  className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700"
                                >
                                  Ver Recibo
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'hotmart' && (
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <KeyRound className="w-5 h-5 text-amber-600" />
                        Gerador de Chaves de Licença para Clientes Hotmart
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Sempre que realizar uma venda na Hotmart (ou configurar seu Webhook), gere uma chave abaixo e envie ao comprador para ele ativar a loja dele.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleGenerateHotmartLicense('Pro')}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                      >
                        + Gerar Chave Plano PRO
                      </button>
                      <button
                        onClick={() => handleGenerateHotmartLicense('Enterprise')}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs"
                      >
                        + Gerar Chave ENTERPRISE
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                          <th className="py-3 px-4">Código da Licença</th>
                          <th className="py-3 px-4">Plano Liberado</th>
                          <th className="py-3 px-4">Estado</th>
                          <th className="py-3 px-4">Loja Ativada</th>
                          <th className="py-3 px-4 text-right">Copiar</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {(db.hotmartLicenses || DEFAULT_HOTMART_KEYS).map((lic) => (
                          <tr key={lic.code}>
                            <td className="py-3 px-4 font-mono font-bold text-slate-900">
                              {lic.code}
                            </td>
                            <td className="py-3 px-4 font-bold text-indigo-700">
                              {lic.plan}
                            </td>
                            <td className="py-3 px-4">
                              {lic.used ? (
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                                  Utilizada
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                                  Disponível
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-slate-600">
                              {lic.usedByStore || '—'}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => {
                                  navigator.clipboard?.writeText(lic.code);
                                  showToast(`Chave ${lic.code} copiada!`);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700"
                              >
                                <Copy className="w-3.5 h-3.5" /> Copiar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {settingsSubTab === 'backup' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                        <Download className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">
                        Exportar Backup Completo da Loja
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Descarregue um ficheiro JSON estruturado contendo todos os produtos, Kardex, vendas, fornecedores, meios de pagamento e utilizadores exclusivos de <strong>{activeStore.name}</strong>.
                      </p>
                    </div>
                    <button
                      onClick={handleExportStoreBackup}
                      className="mt-6 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Descarregar Backup JSON Agora
                    </button>
                  </div>

                  <div className="bg-white rounded-2xl border border-rose-200 p-6 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900">
                        Zerar Operações da Loja (Reset de Inventário)
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Remove todos os produtos, histórico de vendas e movimentações Kardex apenas desta loja, mantendo a conta da loja, equipa e meios de pagamento intactos.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowResetStoreConfirm(true)}
                      className="mt-6 w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
                    >
                      Limpar Dados Operacionais desta Loja
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* MODAIS */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900">
                  {editingPaymentMethod
                    ? 'Editar Forma de Pagamento'
                    : 'Nova Forma de Pagamento da Loja'}
                </h3>
              </div>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePaymentMethod} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tipo / Categoria do Meio de Pagamento *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {[
                    { id: 'Carteira Móvel', label: 'Carteira Móvel' },
                    { id: 'Bancário', label: 'Conta Bancária' },
                    { id: 'PayPal', label: 'PayPal' },
                    { id: 'Numerário / POS', label: 'Numerário / POS' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setPmFormCategory(cat.id);
                        if (cat.id === 'Carteira Móvel') setPmFormProvider('M-Pesa');
                        if (cat.id === 'Bancário') setPmFormProvider('Millennium bim');
                        if (cat.id === 'PayPal') setPmFormProvider('PayPal');
                        if (cat.id === 'Numerário / POS')
                          setPmFormProvider('Numerário (Caixa)');
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-bold border transition ${
                        pmFormCategory === cat.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {pmFormCategory === 'Carteira Móvel'
                      ? 'Operadora Móvel (Moçambique) *'
                      : pmFormCategory === 'Bancário'
                      ? 'Instituição Bancária *'
                      : 'Provedor / Canal *'}
                  </label>
                  {pmFormCategory === 'Carteira Móvel' ? (
                    <select
                      name="provider"
                      value={pmFormProvider}
                      onChange={(e) => setPmFormProvider(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                    >
                      {MOZ_WALLETS.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.label} ({w.prefixHint})
                        </option>
                      ))}
                    </select>
                  ) : pmFormCategory === 'Bancário' ? (
                    <select
                      name="provider"
                      value={pmFormProvider}
                      onChange={(e) => setPmFormProvider(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                    >
                      {MOZ_BANKS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  ) : pmFormCategory === 'PayPal' ? (
                    <input
                      name="provider"
                      readOnly
                      value="PayPal"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 font-semibold"
                    />
                  ) : (
                    <select
                      name="provider"
                      value={pmFormProvider}
                      onChange={(e) => setPmFormProvider(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                    >
                      <option value="Numerário (Caixa)">Numerário (Dinheiro)</option>
                      <option value="POS Multibanco / Cartão">
                        Terminal POS (Ponto24 / Visa)
                      </option>
                    </select>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome de Exibição no PDV *
                  </label>
                  <input
                    name="label"
                    required
                    defaultValue={
                      editingPaymentMethod?.label ||
                      (pmFormCategory === 'Carteira Móvel'
                        ? 'M-Pesa Vodacom Loja'
                        : pmFormCategory === 'Bancário'
                        ? 'Transferência Bancária'
                        : pmFormCategory === 'PayPal'
                        ? 'PayPal Internacional'
                        : 'Numerário / Caixa')
                    }
                    placeholder="Ex: M-Pesa Balcão 01"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nome do Titular da Conta *
                  </label>
                  <input
                    name="accountHolder"
                    required
                    defaultValue={editingPaymentMethod?.accountHolder || activeStore.name}
                    placeholder="Nome registado na conta"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {pmFormCategory === 'Carteira Móvel'
                      ? 'Número de Celular (84/85/86/87/82) *'
                      : pmFormCategory === 'Bancário'
                      ? 'Número da Conta Bancária *'
                      : pmFormCategory === 'PayPal'
                      ? 'E-mail da Conta PayPal *'
                      : 'Identificação do Caixa / Terminal *'}
                  </label>
                  <input
                    name="accountNumber"
                    required
                    type={pmFormCategory === 'PayPal' ? 'email' : 'text'}
                    defaultValue={editingPaymentMethod?.accountNumber || ''}
                    placeholder={
                      pmFormCategory === 'Carteira Móvel'
                        ? 'Ex: 84 123 4567'
                        : pmFormCategory === 'Bancário'
                        ? 'Ex: 194827104'
                        : pmFormCategory === 'PayPal'
                        ? 'pagamentos@suaempresa.co.mz'
                        : 'Caixa Principal'
                    }
                    className="w-full px-3.5 py-2 text-sm font-mono rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {pmFormCategory === 'Bancário'
                      ? 'NIB (21 dígitos) / IBAN / SWIFT'
                      : pmFormCategory === 'Carteira Móvel'
                      ? 'Código de Comerciante / Agente (Opcional)'
                      : pmFormCategory === 'PayPal'
                      ? 'Link PayPal.me (Opcional)'
                      : 'Observação Interna (Opcional)'}
                  </label>
                  <input
                    name="nibOrCode"
                    defaultValue={editingPaymentMethod?.nibOrCode || ''}
                    placeholder={
                      pmFormCategory === 'Bancário'
                        ? '0001 0000 0000 0000 0000 0'
                        : pmFormCategory === 'Carteira Móvel'
                        ? 'Ex: Cód. Comerciante 509421'
                        : pmFormCategory === 'PayPal'
                        ? 'paypal.me/sualoja'
                        : ''
                    }
                    className="w-full px-3.5 py-2 text-xs font-mono rounded-xl border border-slate-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Taxa / Acréscimo (%)
                  </label>
                  <input
                    name="feePercent"
                    type="number"
                    step="0.1"
                    min="0"
                    max="30"
                    defaultValue={editingPaymentMethod?.feePercent ?? 0}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Instruções de Pagamento para o Operador / Cliente
                </label>
                <input
                  name="instructions"
                  defaultValue={editingPaymentMethod?.instructions || ''}
                  placeholder="Ex: Confirmar SMS de transferência antes de emitir o talão."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 rounded-xl text-sm text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm"
                >
                  {editingPaymentMethod ? 'Guardar Alterações' : 'Ativar Forma de Pagamento'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {upgradeTargetPlan && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Subscrição StockFlow Pro SaaS
                </span>
                <h3 className="text-lg font-bold">
                  Ativar Plano {upgradeTargetPlan}
                </h3>
              </div>
              <button
                onClick={() => setUpgradeTargetPlan(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmPlanCheckout} className="p-6 space-y-4">
              {(() => {
                const targetObj = SAAS_PLANS[upgradeTargetPlan];
                return (
                  <>
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-emerald-900">
                          {activeStore.name}
                        </div>
                        <div className="text-[11px] text-emerald-700">
                          Ciclo mensal • Ativação imediata
                        </div>
                      </div>
                      <div className="text-xl font-extrabold text-emerald-800">
                        {formatMoney(targetObj?.priceMT || 0, 'MT')}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Escolha como pagar a assinatura SaaS:
                      </label>
                      <select
                        name="payChannel"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white"
                      >
                        <option value="M-Pesa (Vodacom MZ)">
                          M-Pesa Moçambique (84 900 5500 - StockFlow Lda)
                        </option>
                        <option value="e-Mola (Movitel MZ)">
                          e-Mola Moçambique (86 900 5500 - StockFlow Lda)
                        </option>
                        <option value="Transferência Millennium bim / BCI">
                          Transferência Bancária (NIB: 0001 0000 8841 2290 1123 4)
                        </option>
                        <option value="PayPal Corporate">
                          PayPal Internacional (billing@stockflowpro.com)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Código de Confirmação / Referência da Transação *
                      </label>
                      <input
                        name="reference"
                        required
                        defaultValue={`MP${Math.floor(100000 + Math.random() * 899999)}.MZ`}
                        className="w-full px-3.5 py-2 text-sm font-mono rounded-xl border border-slate-200"
                      />
                    </div>

                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setUpgradeTargetPlan(null)}
                        className="px-4 py-2 rounded-xl text-sm text-slate-600 hover:bg-slate-100"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm"
                      >
                        Confirmar Pagamento &amp; Ativar
                      </button>
                    </div>
                  </>
                );
              })()}
            </form>
          </div>
        </div>
      )}

      {saasReceiptModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase text-emerald-600">
                  Recibo Oficial StockFlow Pro
                </span>
                <h3 className="font-mono font-bold text-base text-slate-900">
                  {saasReceiptModal.id}
                </h3>
              </div>
              <button
                onClick={() => setSaasReceiptModal(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Loja Subscritora:</span>
                <span className="font-bold text-slate-900">{activeStore.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">NUIT:</span>
                <span className="text-slate-800">{activeStore.nuit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Plano Ativado:</span>
                <span className="font-bold text-emerald-700">
                  StockFlow {saasReceiptModal.plan}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Meio Pagamento:</span>
                <span className="text-slate-800">{saasReceiptModal.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Referência:</span>
                <span className="font-mono text-slate-800">{saasReceiptModal.reference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Data Pagamento:</span>
                <span className="text-slate-800">{saasReceiptModal.paidAt}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-600">Total Liquidado:</span>
              <span className="text-lg font-extrabold text-slate-900">
                {formatMoney(saasReceiptModal.amountMT, 'MT')}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Imprimir
              </button>
              <button
                onClick={() => setSaasReceiptModal(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {showResetStoreConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900">
              Limpar inventário de {activeStore.name}?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Esta ação apaga todos os produtos, histórico de vendas e Kardex desta loja. Os dados das outras lojas, sua equipa e formas de pagamento não serão afetados.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowResetStoreConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                onClick={handleResetStoreOperations}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Confirmar Limpeza
              </button>
            </div>
          </div>
        </div>
      )}

      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">
                {editingProduct ? 'Editar Artigo' : 'Novo Artigo no Estoque'}
              </h3>
              <button
                onClick={() => setShowProductModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Código SKU / Barras *
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      name="sku"
                      required
                      value={productFormSku}
                      onChange={(e) => setProductFormSku(e.target.value)}
                      className="w-full px-3 py-2 text-sm font-mono rounded-xl border border-slate-200"
                    />
                    <button
                      type="button"
                      onClick={() => setProductFormSku(generateSku(activeStore.name))}
                      className="px-2.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600"
                      title="Gerar SKU automático"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Categoria *
                  </label>
                  <input
                    name="category"
                    required
                    defaultValue={editingProduct?.category || 'Geral'}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome / Descrição do Produto *
                </label>
                <input
                  name="name"
                  required
                  defaultValue={editingProduct?.name || ''}
                  placeholder="Ex: Teclado Mecânico Sem Fio"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preço Custo ({currency})
                  </label>
                  <input
                    name="costPrice"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={productFormCost}
                    onChange={(e) => setProductFormCost(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Preço Venda ({currency})
                  </label>
                  <input
                    name="salePrice"
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={productFormSale}
                    onChange={(e) => setProductFormSale(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                <div className="bg-emerald-50 rounded-xl p-2.5 flex flex-col justify-center">
                  <span className="text-[10px] font-bold uppercase text-emerald-700">
                    Margem Estimada
                  </span>
                  <span className="text-base font-extrabold text-emerald-800">
                    {productFormCost > 0
                      ? `${Math.round(
                          ((productFormSale - productFormCost) / productFormCost) * 100
                        )}%`
                      : '100%'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estoque Atual
                  </label>
                  <input
                    name="stock"
                    type="number"
                    min="0"
                    required
                    defaultValue={editingProduct?.stock ?? 10}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Estoque Mínimo
                  </label>
                  <input
                    name="minStock"
                    type="number"
                    min="0"
                    required
                    defaultValue={
                      editingProduct?.minStock ?? activeStore.lowStockThresholdDefault
                    }
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Unidade
                  </label>
                  <select
                    name="unit"
                    defaultValue={editingProduct?.unit || 'Un'}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Un">Unidade (Un)</option>
                    <option value="Cx">Caixa (Cx)</option>
                    <option value="Kg">Quilograma (Kg)</option>
                    <option value="L">Litro (L)</option>
                    <option value="Pct">Pacote (Pct)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fornecedor
                  </label>
                  <select
                    name="supplierId"
                    defaultValue={editingProduct?.supplierId || ''}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="">Sem fornecedor</option>
                    {storeData.suppliers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.company}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lote / Série
                  </label>
                  <input
                    name="batch"
                    defaultValue={editingProduct?.batch || ''}
                    placeholder="Opcional"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Data Validade
                  </label>
                  <input
                    name="expiryDate"
                    type="date"
                    defaultValue={editingProduct?.expiryDate || ''}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
                >
                  Guardar Artigo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {labelModalProduct && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-400">
                Etiqueta de Prateleira
              </span>
              <button
                onClick={() => setLabelModalProduct(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-xl p-5 text-center space-y-2 bg-slate-50">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {activeStore.name}
              </div>
              <div className="font-bold text-base text-slate-900">
                {labelModalProduct.name}
              </div>
              <div className="text-2xl font-extrabold text-emerald-700">
                {formatMoney(labelModalProduct.salePrice, currency)}
              </div>
              <div className="pt-2 flex flex-col items-center">
                <svg className="h-10 w-44" viewBox="0 0 180 40">
                  {[4, 10, 14, 22, 26, 34, 42, 46, 54, 62, 68, 74, 82, 90, 96, 104, 112, 118, 126, 134, 140, 148, 156, 164, 170].map(
                    (x, i) => (
                      <rect
                        key={i}
                        x={x}
                        y="2"
                        width={i % 3 === 0 ? '3' : '1.5'}
                        height="30"
                        fill="#0f172a"
                      />
                    )
                  )}
                </svg>
                <span className="font-mono text-xs font-bold tracking-widest text-slate-700 mt-1">
                  {labelModalProduct.sku}
                </span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Imprimir Etiqueta
            </button>
          </div>
        </div>
      )}

      {showMovementModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">
                {movementFormType === 'ENTRADA'
                  ? 'Registar Entrada de Estoque'
                  : 'Registar Saída / Perda'}
              </h3>
              <button
                onClick={() => setShowMovementModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterMovement} className="p-6 space-y-4">
              <input type="hidden" name="type" value={movementFormType} />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Selecionar Produto *
                </label>
                <select
                  name="productId"
                  required
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                >
                  {storeData.products.map((p) => (
                    <option key={p.id} value={p.id}>
                      [{p.sku}] {p.name} (Atual: {p.stock} {p.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Quantidade *
                  </label>
                  <input
                    name="quantity"
                    type="number"
                    min="1"
                    required
                    defaultValue={10}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                {movementFormType === 'ENTRADA' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Custo Unitário ({currency})
                    </label>
                    <input
                      name="unitCost"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Opcional"
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                    />
                  </div>
                )}
              </div>

              {movementFormType === 'ENTRADA' && (
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input type="checkbox" name="updateCostPrice" defaultChecked />
                  Atualizar preço de custo do produto com este valor
                </label>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Motivo / Nº Guia ou Observação *
                </label>
                <input
                  name="reason"
                  required
                  placeholder={
                    movementFormType === 'ENTRADA'
                      ? 'Ex: Compra Fornecedor Guia #409'
                      : 'Ex: Produto danificado / Consumo interno'
                  }
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowMovementModal(false)}
                  className="px-4 py-2 rounded-xl text-sm text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded-xl text-white text-sm font-bold ${
                    movementFormType === 'ENTRADA'
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  Confirmar Registo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {receiptModalSale && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="p-6 font-mono text-xs space-y-3 bg-amber-50/30">
              <div className="text-center border-b border-dashed border-slate-300 pb-3">
                <div className="font-bold text-sm text-slate-900 uppercase">
                  {activeStore.name}
                </div>
                <div className="text-slate-500">NUIT: {activeStore.nuit}</div>
                <div className="text-slate-500">{activeStore.address}</div>
                <div className="mt-2 font-bold text-slate-800">
                  TALÃO DE VENDA #{receiptModalSale.id}
                </div>
                <div className="text-slate-400">{receiptModalSale.createdAt}</div>
              </div>

              <div className="space-y-1.5 border-b border-dashed border-slate-300 pb-3">
                {receiptModalSale.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span className="truncate pr-2">
                      {it.qty}x {it.name}
                    </span>
                    <span className="font-bold whitespace-nowrap">
                      {formatMoney(it.qty * it.price, currency)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatMoney(receiptModalSale.subtotal, currency)}</span>
                </div>
                {receiptModalSale.discount > 0 && (
                  <div className="flex justify-between">
                    <span>Desconto:</span>
                    <span>-{formatMoney(receiptModalSale.discount, currency)}</span>
                  </div>
                )}
                {receiptModalSale.feeAmount > 0 && (
                  <div className="flex justify-between">
                    <span>Taxa Pagamento:</span>
                    <span>+{formatMoney(receiptModalSale.feeAmount, currency)}</span>
                  </div>
                )}
                {receiptModalSale.vatRate > 0 && (
                  <div className="flex justify-between">
                    <span>IVA ({receiptModalSale.vatRate}%):</span>
                    <span>{formatMoney(receiptModalSale.vatAmount || 0, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1">
                  <span>TOTAL PAGO:</span>
                  <span>{formatMoney(receiptModalSale.total, currency)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Meio:</span>
                  <span className="font-bold">{receiptModalSale.paymentMethod}</span>
                </div>
                {receiptModalSale.transactionRef && (
                  <div className="flex justify-between text-slate-500">
                    <span>Ref. Transação:</span>
                    <span>{receiptModalSale.transactionRef}</span>
                  </div>
                )}
                {receiptModalSale.change > 0 && (
                  <div className="flex justify-between text-slate-500">
                    <span>Troco:</span>
                    <span>{formatMoney(receiptModalSale.change, currency)}</span>
                  </div>
                )}
              </div>

              <div className="text-center text-[11px] text-slate-500 pt-3 border-t border-dashed border-slate-300 space-y-1">
                <div>Operador: {receiptModalSale.sellerName}</div>
                <div>{activeStore.receiptFooter || 'Obrigado pela preferência!'}</div>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" /> Imprimir
              </button>
              <button
                onClick={() => setReceiptModalSale(null)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {showSupplierModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Cadastrar Fornecedor</h3>
              <button
                onClick={() => setShowSupplierModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSupplier} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome da Empresa Fornecedora *
                </label>
                <input
                  name="company"
                  required
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pessoa de Contacto
                  </label>
                  <input
                    name="contact"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NUIT
                  </label>
                  <input
                    name="nuit"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Telefone
                  </label>
                  <input
                    name="phone"
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Prazo Entrega (Dias)
                  </label>
                  <input
                    name="leadTimeDays"
                    type="number"
                    min="1"
                    defaultValue={3}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  E-mail Comercial
                </label>
                <input
                  name="email"
                  type="email"
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSupplierModal(false)}
                  className="px-4 py-2 rounded-xl text-sm text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold"
                >
                  Guardar Fornecedor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUserModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Adicionar Membro à Loja</h3>
              <button
                onClick={() => setShowUserModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddStoreUser} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome Completo *
                </label>
                <input
                  name="name"
                  required
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  E-mail de Login *
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Perfil / Permissão
                  </label>
                  <select
                    name="role"
                    className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="Operador de Caixa">Operador de Caixa</option>
                    <option value="Estoquista">Estoquista</option>
                    <option value="Gerente">Gerente</option>
                    <option value="Administrador">Administrador</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Senha Inicial *
                  </label>
                  <input
                    name="password"
                    defaultValue="123"
                    required
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200"
                  />
                </div>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 rounded-xl text-sm text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-bold"
                >
                  Criar Utilizador
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
