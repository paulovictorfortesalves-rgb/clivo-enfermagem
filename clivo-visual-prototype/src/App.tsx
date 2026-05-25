import { useEffect, useMemo, useState, type ReactNode } from 'react';

type TabKey = 'home' | 'areas' | 'search' | 'favorites' | 'more';
type AreaKey =
  | 'evolutions'
  | 'admissions'
  | 'discharges'
  | 'notes'
  | 'calculators'
  | 'scales'
  | 'procedures'
  | 'medications'
  | 'protocols';

type ColorName = 'lavender' | 'mint' | 'yellow' | 'peach' | 'blue' | 'green' | 'pink' | 'cream';
type IllustrationKind =
  | 'hero'
  | 'note'
  | 'clipboard'
  | 'calculator'
  | 'scale'
  | 'pill'
  | 'shield'
  | 'chat'
  | 'pulse'
  | 'drop'
  | 'spark';

type AreaItem = {
  key: AreaKey;
  title: string;
  short: string;
  description: string;
  color: ColorName;
  icon: IllustrationKind;
};

type SearchItem = {
  id: string;
  title: string;
  area: string;
  areaKey: AreaKey;
  summary: string;
  color: ColorName;
};

type QuickNote = {
  id: string;
  title: string;
  text: string;
  createdAt: string;
};

const NOTE_STORAGE_KEY = 'clivo_visual_notes';

const areas: AreaItem[] = [
  {
    key: 'evolutions',
    title: 'Evoluções',
    short: 'Textos de prontuário',
    description: 'Gerador simples de evolução por perfil.',
    color: 'mint',
    icon: 'note'
  },
  {
    key: 'admissions',
    title: 'Admissões',
    short: 'Entrada organizada',
    description: 'Ficha rápida de admissão mockada.',
    color: 'lavender',
    icon: 'clipboard'
  },
  {
    key: 'discharges',
    title: 'Altas',
    short: 'Saída segura',
    description: 'Checklist visual de alta e orientações.',
    color: 'yellow',
    icon: 'shield'
  },
  {
    key: 'notes',
    title: 'Anotações',
    short: 'Registro rápido',
    description: 'Bloco de anotações com localStorage.',
    color: 'peach',
    icon: 'note'
  },
  {
    key: 'calculators',
    title: 'Calculadoras',
    short: 'Ferramentas úteis',
    description: 'IMC visual para teste de formulário.',
    color: 'blue',
    icon: 'calculator'
  },
  {
    key: 'scales',
    title: 'Escalas',
    short: 'Avaliação rápida',
    description: 'Glasgow simplificada com chips.',
    color: 'green',
    icon: 'scale'
  },
  {
    key: 'procedures',
    title: 'Procedimentos',
    short: 'Passo a passo',
    description: 'Checklist de curativo simples.',
    color: 'lavender',
    icon: 'pulse'
  },
  {
    key: 'medications',
    title: 'Medicamentos',
    short: 'Consulta mock',
    description: 'Lista filtrável de medicamentos exemplo.',
    color: 'pink',
    icon: 'pill'
  },
  {
    key: 'protocols',
    title: 'Protocolos',
    short: 'Fluxos visuais',
    description: 'Fluxo mockado de protocolo de sepse.',
    color: 'mint',
    icon: 'shield'
  }
];

const searchItems: SearchItem[] = [
  {
    id: 'evolucao-clinica',
    title: 'Evolução Clínica e Cirúrgica',
    area: 'Evoluções',
    areaKey: 'evolutions',
    summary: 'Modelo por extenso para acompanhamento diário.',
    color: 'mint'
  },
  {
    id: 'admissao-rapida',
    title: 'Resumo de admissão',
    area: 'Admissões',
    areaKey: 'admissions',
    summary: 'Ficha curta com queixa, sinais vitais e acompanhante.',
    color: 'lavender'
  },
  {
    id: 'alta-checklist',
    title: 'Checklist de alta',
    area: 'Altas',
    areaKey: 'discharges',
    summary: 'Pendências, orientações e compreensão do paciente.',
    color: 'yellow'
  },
  {
    id: 'anotacao-rapida',
    title: 'Anotação rápida',
    area: 'Anotações',
    areaKey: 'notes',
    summary: 'Bloco visual para salvar notas locais.',
    color: 'peach'
  },
  {
    id: 'imc',
    title: 'Calculadora de IMC',
    area: 'Calculadoras',
    areaKey: 'calculators',
    summary: 'Peso, altura, valor final e classificação simples.',
    color: 'blue'
  },
  {
    id: 'glasgow',
    title: 'Escala de Glasgow',
    area: 'Escalas',
    areaKey: 'scales',
    summary: 'Ocular, verbal, motora e classificação visual.',
    color: 'green'
  },
  {
    id: 'curativo-simples',
    title: 'Checklist de curativo simples',
    area: 'Procedimentos',
    areaKey: 'procedures',
    summary: 'Etapas marcáveis com progresso.',
    color: 'lavender'
  },
  {
    id: 'dipirona',
    title: 'Dipirona',
    area: 'Medicamentos',
    areaKey: 'medications',
    summary: 'Consulta mockada com cuidados de enfermagem.',
    color: 'pink'
  },
  {
    id: 'sepse-mock',
    title: 'Fluxo visual de sepse',
    area: 'Protocolos',
    areaKey: 'protocols',
    summary: 'Checklist educacional e mockado.',
    color: 'mint'
  }
];

const medications = [
  {
    id: 'dipirona',
    name: 'Dipirona',
    className: 'Analgésico e antitérmico',
    care: 'Conferir prescrição, alergias, via, dose e horário antes da administração.',
    observation: 'Observar resposta à dor ou febre e registrar intercorrências.'
  },
  {
    id: 'paracetamol',
    name: 'Paracetamol',
    className: 'Analgésico e antitérmico',
    care: 'Verificar prescrição, horário e histórico de uso recente.',
    observation: 'Atenção a limites diários definidos pela prescrição e rotina do serviço.'
  },
  {
    id: 'ceftriaxona',
    name: 'Ceftriaxona',
    className: 'Antimicrobiano cefalosporina',
    care: 'Checar alergias, diluição, compatibilidade e tempo de infusão conforme rotina.',
    observation: 'Registrar administração e comunicar reações ou intercorrências.'
  },
  {
    id: 'omeprazol',
    name: 'Omeprazol',
    className: 'Inibidor da bomba de prótons',
    care: 'Conferir prescrição, via, preparo e horário programado.',
    observation: 'Acompanhar aceitação, queixas gastrointestinais e orientações realizadas.'
  },
  {
    id: 'sf09',
    name: 'Soro fisiológico 0,9%',
    className: 'Solução cristaloide isotônica',
    care: 'Verificar indicação prescrita, volume, velocidade, acesso e permeabilidade.',
    observation: 'Acompanhar local do acesso, sinais flogísticos e balanço quando aplicável.'
  }
];

const procedureSteps = [
  'Higienizar as mãos',
  'Separar material',
  'Calçar luvas',
  'Remover curativo anterior',
  'Avaliar ferida',
  'Realizar limpeza',
  'Aplicar cobertura',
  'Registrar procedimento'
];

const dischargeChecklist = [
  'Orientações fornecidas',
  'Prescrição conferida',
  'Sinais de alerta explicados',
  'Retorno/agendamento informado',
  'Paciente/acompanhante compreendeu as orientações'
];

const protocolSteps = [
  'Identificar sinais de alerta',
  'Comunicar equipe responsável',
  'Verificar sinais vitais',
  'Coletar informações iniciais',
  'Registrar condutas',
  'Acompanhar resposta clínica'
];

const quickAreaKeys: AreaKey[] = ['evolutions', 'calculators', 'scales', 'medications'];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [activeArea, setActiveArea] = useState<AreaKey | null>(null);
  const [favorites, setFavorites] = useState<string[]>(['evolucao-clinica', 'imc', 'dipirona']);

  const openArea = (areaKey: AreaKey) => {
    setActiveArea(areaKey);
    setActiveTab('areas');
  };

  const handleTabChange = (tab: TabKey) => {
    setActiveArea(null);
    setActiveTab(tab);
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const screen = activeArea ? (
    <AreaDetailScreen areaKey={activeArea} onBack={() => setActiveArea(null)} />
  ) : (
    <MainScreen
      activeTab={activeTab}
      favorites={favorites}
      onOpenArea={openArea}
      onToggleFavorite={toggleFavorite}
    />
  );

  return (
    <main className="desktop-stage">
      <AppShell activeTab={activeTab} onTabChange={handleTabChange}>
        {screen}
      </AppShell>
    </main>
  );
}

function MainScreen({
  activeTab,
  favorites,
  onOpenArea,
  onToggleFavorite
}: {
  activeTab: TabKey;
  favorites: string[];
  onOpenArea: (areaKey: AreaKey) => void;
  onToggleFavorite: (id: string) => void;
}) {
  switch (activeTab) {
    case 'areas':
      return <AreasScreen onOpenArea={onOpenArea} />;
    case 'search':
      return (
        <SearchScreen
          favorites={favorites}
          onOpenArea={onOpenArea}
          onToggleFavorite={onToggleFavorite}
        />
      );
    case 'favorites':
      return (
        <FavoritesScreen
          favorites={favorites}
          onOpenArea={onOpenArea}
          onToggleFavorite={onToggleFavorite}
        />
      );
    case 'more':
      return <MoreScreen />;
    case 'home':
    default:
      return (
        <HomeScreen
          favorites={favorites}
          onOpenArea={onOpenArea}
          onToggleFavorite={onToggleFavorite}
        />
      );
  }
}

function AppShell({
  activeTab,
  children,
  onTabChange
}: {
  activeTab: TabKey;
  children: ReactNode;
  onTabChange: (tab: TabKey) => void;
}) {
  return (
    <div className="phone-shell">
      <div className="app-content">{children}</div>
      <BottomTab activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}

function BottomTab({
  activeTab,
  onTabChange
}: {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}) {
  const tabs: Array<{ icon: IllustrationKind; key: TabKey; label: string }> = [
    { icon: 'spark', key: 'home', label: 'Início' },
    { icon: 'shield', key: 'areas', label: 'Áreas' },
    { icon: 'note', key: 'search', label: 'Buscar' },
    { icon: 'pulse', key: 'favorites', label: 'Favoritos' },
    { icon: 'chat', key: 'more', label: 'Mais' }
  ];

  return (
    <nav className="bottom-tab" aria-label="Navegação principal">
      {tabs.map((tab) => (
        <button
          className={activeTab === tab.key ? 'tab-item active' : 'tab-item'}
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          type="button"
        >
          <MiniIcon kind={tab.icon} />
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

function HomeScreen({
  favorites,
  onOpenArea,
  onToggleFavorite
}: {
  favorites: string[];
  onOpenArea: (areaKey: AreaKey) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const quickAreas = quickAreaKeys.map((key) => areas.find((area) => area.key === key)!);

  return (
    <div className="screen home-screen">
      <header className="topbar">
        <div className="brand-mark">Clivo</div>
        <button className="round-button" type="button" aria-label="Abrir assistente">
          <MiniIcon kind="chat" />
        </button>
      </header>

      <div className="greeting">
        <span>Bom plantão</span>
        <strong>O que vamos consultar?</strong>
      </div>

      <HeroCard />

      <SearchBar
        onChange={setQuery}
        placeholder="Buscar evolução, cálculo ou escala"
        value={query}
      />

      <SectionHeader subtitle="Atalhos práticos para testar o fluxo" title="Acesso rápido" />
      <div className="quick-grid">
        {quickAreas.map((area) => (
          <AreaCard compact item={area} key={area.key} onClick={() => onOpenArea(area.key)} />
        ))}
      </div>

      <SectionHeader subtitle="Conteúdos mockados vistos recentemente" title="Recentes" />
      <div className="recent-list">
        {searchItems.slice(0, 3).map((item) => (
          <SearchResultCard
            favorite={favorites.includes(item.id)}
            item={item}
            key={item.id}
            onOpen={() => onOpenArea(item.areaKey)}
            onToggleFavorite={() => onToggleFavorite(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function AreasScreen({ onOpenArea }: { onOpenArea: (areaKey: AreaKey) => void }) {
  return (
    <div className="screen">
      <PageHeader
        eyebrow="Central Clivo"
        subtitle="Cada card abre uma tela simples com funcionalidade de teste."
        title="Áreas"
      />
      <div className="area-grid">
        {areas.map((area) => (
          <AreaCard item={area} key={area.key} onClick={() => onOpenArea(area.key)} />
        ))}
      </div>
    </div>
  );
}

function SearchScreen({
  favorites,
  onOpenArea,
  onToggleFavorite
}: {
  favorites: string[];
  onOpenArea: (areaKey: AreaKey) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const normalizedQuery = normalizeText(query);
  const filtered = searchItems.filter((item) =>
    normalizeText(`${item.title} ${item.area} ${item.summary}`).includes(normalizedQuery)
  );

  return (
    <div className="screen">
      <PageHeader
        eyebrow="Busca visual"
        subtitle="Filtra conteúdos mockados das áreas do protótipo."
        title="Buscar"
      />
      <SearchBar
        onChange={setQuery}
        placeholder="Buscar por área, cálculo, anotação..."
        value={query}
      />
      <div className="result-count">{filtered.length} resultado(s)</div>
      <div className="recent-list">
        {filtered.map((item) => (
          <SearchResultCard
            favorite={favorites.includes(item.id)}
            item={item}
            key={item.id}
            onOpen={() => onOpenArea(item.areaKey)}
            onToggleFavorite={() => onToggleFavorite(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function FavoritesScreen({
  favorites,
  onOpenArea,
  onToggleFavorite
}: {
  favorites: string[];
  onOpenArea: (areaKey: AreaKey) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const favoriteItems = searchItems.filter((item) => favorites.includes(item.id));

  return (
    <div className="screen">
      <PageHeader
        eyebrow="Acesso rápido"
        subtitle="Favoritos mockados em estado local."
        title="Favoritos"
      />
      <div className="recent-list">
        {favoriteItems.length > 0 ? (
          favoriteItems.map((item) => (
            <SearchResultCard
              favorite
              item={item}
              key={item.id}
              onOpen={() => onOpenArea(item.areaKey)}
              onToggleFavorite={() => onToggleFavorite(item.id)}
            />
          ))
        ) : (
          <ResultCard
            color="lavender"
            eyebrow="Sem favoritos"
            title="Toque no coração de algum conteúdo para salvar aqui."
          />
        )}
      </div>
    </div>
  );
}

function MoreScreen() {
  const [visualMode, setVisualMode] = useState('Pastel premium');

  return (
    <div className="screen">
      <PageHeader
        eyebrow="Protótipo"
        subtitle="Espaço de apoio para testar páginas futuras."
        title="Mais"
      />
      <div className="more-grid">
        <PastelCard className="more-card" color="mint">
          <MiniIcon kind="spark" />
          <div>
            <h3>Sobre o Clivo</h3>
            <p>Central educacional de consulta prática para estágio e plantão.</p>
          </div>
        </PastelCard>
        <PastelCard className="more-card" color="lavender">
          <MiniIcon kind="chat" />
          <div>
            <h3>Assistente Clivo</h3>
            <p>Prévia visual de um chat acolhedor e objetivo.</p>
          </div>
        </PastelCard>
        <PastelCard className="more-card" color="yellow">
          <MiniIcon kind="shield" />
          <div>
            <h3>Configurações visuais</h3>
            <p>Modo atual: {visualMode}.</p>
            <div className="chip-row tight">
              {['Pastel premium', 'Mais contraste', 'Mais leve'].map((mode) => (
                <FilterChip
                  active={visualMode === mode}
                  key={mode}
                  onClick={() => setVisualMode(mode)}
                >
                  {mode}
                </FilterChip>
              ))}
            </div>
          </div>
        </PastelCard>
        <PastelCard className="more-card" color="peach">
          <MiniIcon kind="note" />
          <div>
            <h3>Versão do protótipo</h3>
            <p>0.2.0 visual mock, sem backend e sem API.</p>
          </div>
        </PastelCard>
      </div>

      <SectionHeader subtitle="Mock de chat para validar linguagem visual" title="Assistente" />
      <AssistantChatMock />
    </div>
  );
}

function AreaDetailScreen({
  areaKey,
  onBack
}: {
  areaKey: AreaKey;
  onBack: () => void;
}) {
  const area = areas.find((item) => item.key === areaKey)!;

  return (
    <div className="screen detail-screen">
      <button className="back-button" onClick={onBack} type="button">
        <MiniIcon kind="spark" />
        Voltar
      </button>
      <PageHeader eyebrow={area.short} subtitle={area.description} title={area.title} />
      {areaKey === 'evolutions' ? <EvolutionsArea /> : null}
      {areaKey === 'admissions' ? <AdmissionsArea /> : null}
      {areaKey === 'discharges' ? <DischargesArea /> : null}
      {areaKey === 'notes' ? <NotesArea /> : null}
      {areaKey === 'calculators' ? <CalculatorsArea /> : null}
      {areaKey === 'scales' ? <ScalesArea /> : null}
      {areaKey === 'procedures' ? <ProceduresArea /> : null}
      {areaKey === 'medications' ? <MedicationsArea /> : null}
      {areaKey === 'protocols' ? <ProtocolsArea /> : null}
    </div>
  );
}

function EvolutionsArea() {
  const [profile, setProfile] = useState('Idoso');
  const [condition, setCondition] = useState('Bom');
  const [consciousness, setConsciousness] = useState('Consciente');
  const [pain, setPain] = useState('Sem dor');
  const [observation, setObservation] = useState('');
  const [result, setResult] = useState('');

  const generate = () => {
    const profileText = profile === 'RN' ? 'RN' : `Paciente ${profile.toLowerCase()}`;
    const stateText = condition.toLowerCase();
    const consciousnessText =
      consciousness === 'Consciente'
        ? 'consciente e orientado(a)'
        : consciousness.toLowerCase();
    const painText =
      pain === 'Sem dor'
        ? 'nega dor no momento'
        : `refere dor ${pain.toLowerCase()} em escala verbal`;
    const observationText = observation.trim()
      ? ` ${observation.trim()}`
      : ' Sem outras observações informadas.';

    setResult(
      `${profileText}, em estado geral ${stateText}, ${consciousnessText}, ${painText}.${observationText} Mantido(a) em observação e cuidados de enfermagem.`
    );
  };

  const clear = () => {
    setResult('');
    setObservation('');
  };

  return (
    <div className="form-stack">
      <ChoiceGroup
        label="Perfil do paciente"
        onChange={setProfile}
        options={['Adulto', 'Idoso', 'Gestante', 'RN', 'Criança']}
        value={profile}
      />
      <ChoiceGroup
        label="Estado geral"
        onChange={setCondition}
        options={['Bom', 'Regular', 'Grave']}
        value={condition}
      />
      <ChoiceGroup
        label="Nível de consciência"
        onChange={setConsciousness}
        options={['Consciente', 'Sonolento', 'Desorientado']}
        value={consciousness}
      />
      <ChoiceGroup
        label="Dor"
        onChange={setPain}
        options={['Sem dor', 'Leve', 'Moderada', 'Intensa']}
        value={pain}
      />
      <TextAreaField
        label="Observação livre"
        onChange={setObservation}
        placeholder="Ex.: aceitando dieta, eliminações presentes, pele íntegra..."
        value={observation}
      />
      <div className="button-row">
        <PillButton onClick={generate}>Gerar evolução</PillButton>
        <PillButton onClick={clear} variant="secondary">
          Limpar
        </PillButton>
      </div>
      {result ? (
        <ResultCard color="mint" eyebrow="Evolução gerada" title={result}>
          <PillButton onClick={() => copyText(result)} variant="ghost">
            Copiar texto
          </PillButton>
        </ResultCard>
      ) : null}
    </div>
  );
}

function AdmissionsArea() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [complaint, setComplaint] = useState('');
  const [vitals, setVitals] = useState('');
  const [companion, setCompanion] = useState('Sim');
  const [summary, setSummary] = useState('');

  const generate = () => {
    const patient = name.trim() || 'Paciente sem identificação informada';
    const ageText = age.trim() ? `${age.trim()} anos` : 'idade não informada';
    const complaintText = complaint.trim() || 'queixa principal não informada';
    const vitalsText = vitals.trim() || 'sinais vitais não informados';
    setSummary(
      `${patient}, ${ageText}, admitido(a) para avaliação inicial com queixa principal: ${complaintText}. Sinais vitais resumidos: ${vitalsText}. Acompanhante: ${companion}.`
    );
  };

  return (
    <div className="form-stack">
      <InputField label="Nome ou iniciais do paciente" onChange={setName} value={name} />
      <InputField label="Idade" onChange={setAge} type="number" value={age} />
      <TextAreaField label="Queixa principal" onChange={setComplaint} value={complaint} />
      <InputField label="Sinais vitais resumidos" onChange={setVitals} value={vitals} />
      <ChoiceGroup
        label="Acompanhante"
        onChange={setCompanion}
        options={['Sim', 'Não']}
        value={companion}
      />
      <PillButton onClick={generate}>Gerar resumo de admissão</PillButton>
      {summary ? <ResultCard color="lavender" eyebrow="Resumo" title={summary} /> : null}
    </div>
  );
}

function DischargesArea() {
  const [checked, setChecked] = useState<string[]>([]);
  const done = checked.length === dischargeChecklist.length;

  const toggle = (item: string) => {
    setChecked((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <div className="form-stack">
      <ResultCard
        color={done ? 'green' : 'yellow'}
        eyebrow="Status"
        title={done ? 'Alta organizada' : 'Pendências antes da alta'}
      />
      <div className="check-list">
        {dischargeChecklist.map((item) => (
          <ChecklistItem
            checked={checked.includes(item)}
            key={item}
            label={item}
            onToggle={() => toggle(item)}
          />
        ))}
      </div>
      <PastelCard className="orientation-card" color="cream">
        <h3>Orientações finais mockadas</h3>
        <p>
          Reforçar sinais de alerta, cuidados com medicações prescritas, retorno agendado e canal
          de contato do serviço. Conteúdo visual para teste, sem conduta definitiva.
        </p>
      </PastelCard>
    </div>
  );
}

function NotesArea() {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [notes, setNotes] = useState<QuickNote[]>(() => loadNotes());

  useEffect(() => {
    window.localStorage.setItem(NOTE_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const saveNote = () => {
    if (!title.trim() && !text.trim()) {
      return;
    }

    const note: QuickNote = {
      id: crypto.randomUUID(),
      title: title.trim() || 'Anotação sem título',
      text: text.trim() || 'Sem texto informado.',
      createdAt: new Date().toLocaleString('pt-BR')
    };
    setNotes((current) => [note, ...current]);
    setTitle('');
    setText('');
  };

  return (
    <div className="form-stack">
      <InputField label="Título da anotação" onChange={setTitle} value={title} />
      <TextAreaField label="Texto da anotação" onChange={setText} value={text} />
      <PillButton onClick={saveNote}>Salvar anotação</PillButton>
      <div className="note-list">
        {notes.map((note) => (
          <PastelCard className="saved-note" color="peach" key={note.id}>
            <div>
              <span>{note.createdAt}</span>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </div>
            <button
              className="icon-button"
              onClick={() => setNotes((current) => current.filter((item) => item.id !== note.id))}
              type="button"
            >
              Excluir
            </button>
          </PastelCard>
        ))}
      </div>
    </div>
  );
}

function CalculatorsArea() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<{ value: string; classification: string } | null>(null);

  const calculate = () => {
    const weightValue = Number(weight.replace(',', '.'));
    const heightValue = Number(height.replace(',', '.'));
    if (!weightValue || !heightValue) {
      setResult(null);
      return;
    }
    const imc = weightValue / (heightValue * heightValue);
    const classification =
      imc < 18.5 ? 'baixo peso' : imc < 25 ? 'adequado' : imc < 30 ? 'sobrepeso' : 'obesidade';
    setResult({ value: imc.toFixed(1), classification });
  };

  return (
    <div className="form-stack">
      <InputField label="Peso em kg" onChange={setWeight} type="number" value={weight} />
      <InputField label="Altura em metros" onChange={setHeight} value={height} />
      <PillButton onClick={calculate}>Calcular IMC</PillButton>
      {result ? (
        <ResultCard
          color="blue"
          eyebrow="Resultado"
          title={`IMC ${result.value} - classificação: ${result.classification}.`}
        />
      ) : null}
    </div>
  );
}

function ScalesArea() {
  const [ocular, setOcular] = useState(4);
  const [verbal, setVerbal] = useState(5);
  const [motor, setMotor] = useState(6);
  const total = ocular + verbal + motor;
  const classification = total >= 13 ? 'leve' : total >= 9 ? 'moderado' : 'grave';

  return (
    <div className="form-stack">
      <ScorePicker label="Abertura ocular" max={4} onChange={setOcular} value={ocular} />
      <ScorePicker label="Resposta verbal" max={5} onChange={setVerbal} value={verbal} />
      <ScorePicker label="Resposta motora" max={6} onChange={setMotor} value={motor} />
      <ResultCard
        color={classification === 'leve' ? 'green' : classification === 'moderado' ? 'yellow' : 'peach'}
        eyebrow="Glasgow simplificada"
        title={`Total ${total} pontos - classificação visual: ${classification}.`}
      />
    </div>
  );
}

function ProceduresArea() {
  const [checked, setChecked] = useState<string[]>([]);
  const progress = Math.round((checked.length / procedureSteps.length) * 100);

  const toggle = (item: string) => {
    setChecked((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <div className="form-stack">
      <ResultCard color="lavender" eyebrow="Curativo simples" title={`${progress}% concluído`}>
        <ProgressBar value={progress} />
      </ResultCard>
      <div className="check-list">
        {procedureSteps.map((item) => (
          <ChecklistItem
            checked={checked.includes(item)}
            key={item}
            label={item}
            onToggle={() => toggle(item)}
          />
        ))}
      </div>
    </div>
  );
}

function MedicationsArea() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(medications[0].id);
  const filtered = medications.filter((medication) =>
    normalizeText(medication.name).includes(normalizeText(query))
  );
  const selectedMedication =
    medications.find((medication) => medication.id === selected) ?? medications[0];

  return (
    <div className="form-stack">
      <SearchBar onChange={setQuery} placeholder="Buscar medicamento mockado" value={query} />
      <div className="medicine-list">
        {filtered.map((medication) => (
          <button
            className={selected === medication.id ? 'medicine-pill active' : 'medicine-pill'}
            key={medication.id}
            onClick={() => setSelected(medication.id)}
            type="button"
          >
            {medication.name}
          </button>
        ))}
      </div>
      <ResultCard color="pink" eyebrow={selectedMedication.className} title={selectedMedication.name}>
        <p>{selectedMedication.care}</p>
        <p>{selectedMedication.observation}</p>
      </ResultCard>
    </div>
  );
}

function ProtocolsArea() {
  const [checked, setChecked] = useState<string[]>([]);
  const status =
    checked.length === 0
      ? 'Não iniciado'
      : checked.length === protocolSteps.length
        ? 'Checklist completo'
        : 'Em andamento';

  const toggle = (item: string) => {
    setChecked((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item]
    );
  };

  return (
    <div className="form-stack">
      <ResultCard
        color={status === 'Checklist completo' ? 'green' : status === 'Em andamento' ? 'yellow' : 'mint'}
        eyebrow="Protocolo de sepse visual/mock"
        title={status}
      >
        <p>Protótipo educacional para testar fluxo de cards. Não orienta conduta clínica definitiva.</p>
      </ResultCard>
      <div className="check-list protocol-flow">
        {protocolSteps.map((item, index) => (
          <ChecklistItem
            checked={checked.includes(item)}
            index={index + 1}
            key={item}
            label={item}
            onToggle={() => toggle(item)}
          />
        ))}
      </div>
    </div>
  );
}

function PageHeader({
  eyebrow,
  subtitle,
  title
}: {
  eyebrow: string;
  subtitle: string;
  title: string;
}) {
  return (
    <header className="page-header">
      <span>{eyebrow}</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}

function SectionHeader({
  action,
  onAction,
  subtitle,
  title
}: {
  action?: string;
  onAction?: () => void;
  subtitle?: string;
  title: string;
}) {
  return (
    <div className="section-header">
      <div>
        <h2>{title}</h2>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
      {action ? (
        <PillButton onClick={onAction} variant="ghost">
          {action}
        </PillButton>
      ) : null}
    </div>
  );
}

function HeroCard() {
  return (
    <section className="hero-card">
      <div className="hero-copy">
        <span>Clivo Enfermagem</span>
        <h1>Consulta prática para estágio e plantão</h1>
        <PillButton>Explorar visual</PillButton>
      </div>
      <MockIllustration kind="hero" />
    </section>
  );
}

function SearchBar({
  onChange,
  placeholder,
  value
}: {
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
}) {
  return (
    <label className="search-bar">
      <MiniIcon kind="note" />
      <input
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type="search"
        value={value}
      />
    </label>
  );
}

function FilterChip({
  active,
  children,
  onClick
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button className={active ? 'filter-chip active' : 'filter-chip'} onClick={onClick} type="button">
      {children}
    </button>
  );
}

function PillButton({
  children,
  disabled,
  onClick,
  type = 'button',
  variant = 'primary'
}: {
  children: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'ghost';
}) {
  return (
    <button
      className={`pill-button ${variant}`}
      disabled={disabled}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}

function PastelCard({
  children,
  className = '',
  color = 'lavender'
}: {
  children: ReactNode;
  className?: string;
  color?: ColorName;
}) {
  return <article className={`pastel-card ${color} ${className}`}>{children}</article>;
}

function AreaCard({
  compact,
  item,
  onClick
}: {
  compact?: boolean;
  item: AreaItem;
  onClick: () => void;
}) {
  return (
    <button className="card-button" onClick={onClick} type="button">
      <PastelCard className={compact ? 'area-card compact' : 'area-card'} color={item.color}>
        <MockIllustration kind={item.icon} small={compact} />
        <div>
          <h3>{item.title}</h3>
          <p>{compact ? item.short : item.description}</p>
        </div>
      </PastelCard>
    </button>
  );
}

function SearchResultCard({
  favorite,
  item,
  onOpen,
  onToggleFavorite
}: {
  favorite: boolean;
  item: SearchItem;
  onOpen: () => void;
  onToggleFavorite: () => void;
}) {
  return (
    <PastelCard className="search-result" color={item.color}>
      <button className="result-main" onClick={onOpen} type="button">
        <div className="model-icon">
          <MiniIcon kind={areas.find((area) => area.key === item.areaKey)?.icon ?? 'note'} />
        </div>
        <div>
          <span>{item.area}</span>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
        </div>
      </button>
      <button
        className={favorite ? 'favorite-button active' : 'favorite-button'}
        onClick={onToggleFavorite}
        type="button"
      >
        {favorite ? 'Salvo' : 'Salvar'}
      </button>
    </PastelCard>
  );
}

function ResultCard({
  children,
  color = 'mint',
  eyebrow,
  title
}: {
  children?: ReactNode;
  color?: ColorName;
  eyebrow: string;
  title: string;
}) {
  return (
    <PastelCard className="result-card" color={color}>
      <span>{eyebrow}</span>
      <strong>{title}</strong>
      {children ? <div className="result-extra">{children}</div> : null}
    </PastelCard>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress-track" role="progressbar" aria-valuemax={100} aria-valuemin={0} aria-valuenow={value}>
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}

function ChoiceGroup({
  label,
  onChange,
  options,
  value
}: {
  label: string;
  onChange: (value: string) => void;
  options: string[];
  value: string;
}) {
  return (
    <div className="field-block">
      <span>{label}</span>
      <div className="chip-row">
        {options.map((option) => (
          <FilterChip active={option === value} key={option} onClick={() => onChange(option)}>
            {option}
          </FilterChip>
        ))}
      </div>
    </div>
  );
}

function ScorePicker({
  label,
  max,
  onChange,
  value
}: {
  label: string;
  max: number;
  onChange: (value: number) => void;
  value: number;
}) {
  const scores = Array.from({ length: max }, (_, index) => index + 1);

  return (
    <div className="field-block">
      <span>{label}</span>
      <div className="score-grid">
        {scores.map((score) => (
          <button
            className={score === value ? 'score-chip active' : 'score-chip'}
            key={score}
            onClick={() => onChange(score)}
            type="button"
          >
            {score}
          </button>
        ))}
      </div>
    </div>
  );
}

function InputField({
  label,
  onChange,
  type = 'text',
  value
}: {
  label: string;
  onChange: (value: string) => void;
  type?: 'number' | 'text';
  value: string;
}) {
  return (
    <label className="input-field">
      <span>{label}</span>
      <input onChange={(event) => onChange(event.target.value)} type={type} value={value} />
    </label>
  );
}

function TextAreaField({
  label,
  onChange,
  placeholder,
  value
}: {
  label: string;
  onChange: (value: string) => void;
  placeholder?: string;
  value: string;
}) {
  return (
    <label className="input-field">
      <span>{label}</span>
      <textarea
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        value={value}
      />
    </label>
  );
}

function ChecklistItem({
  checked,
  index,
  label,
  onToggle
}: {
  checked: boolean;
  index?: number;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button className={checked ? 'check-item checked' : 'check-item'} onClick={onToggle} type="button">
      <span className="check-dot">{checked ? '✓' : index ?? ''}</span>
      <span>{label}</span>
    </button>
  );
}

function AssistantChatMock() {
  return (
    <section className="chat-card">
      <header className="chat-header">
        <div className="avatar">
          <MockIllustration kind="chat" small />
        </div>
        <div>
          <strong>Assistente Clivo</strong>
          <span>Mock visual</span>
        </div>
        <div className="chat-actions">
          <button type="button">-</button>
          <button type="button">↺</button>
          <button type="button">×</button>
        </div>
      </header>
      <div className="chat-body">
        <div className="bubble assistant">Bom dia! Posso ajudar com modelos, cálculos e escalas.</div>
        <div className="bubble user">Quero testar uma evolução.</div>
        <div className="bubble assistant">
          Me envie perfil, estado geral, consciência, dor e observações.
        </div>
      </div>
      <footer className="chat-input">
        <button type="button">+</button>
        <input placeholder="Digite uma mensagem..." />
        <button type="button">➜</button>
      </footer>
    </section>
  );
}

function MiniIcon({ kind }: { kind: IllustrationKind }) {
  return (
    <svg aria-hidden="true" className="mini-icon" viewBox="0 0 48 48">
      <g fill="none" stroke="#292334" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
        {kind === 'calculator' ? (
          <>
            <rect height="31" rx="8" width="26" x="11" y="8" />
            <path d="M17 16h14M17 24h2M24 24h2M31 24h1M17 31h2M24 31h2M31 31h1" />
          </>
        ) : kind === 'chat' ? (
          <>
            <path d="M11 15c0-5 5-8 13-8s13 3 13 10-5 11-14 11h-4l-7 7 2-8c-2-2-3-6-3-12Z" />
            <path d="M18 17h12M18 23h8" />
          </>
        ) : kind === 'shield' ? (
          <>
            <path d="M24 6 37 11v10c0 9-5 16-13 20-8-4-13-11-13-20V11L24 6Z" />
            <path d="m18 23 4 4 8-10" />
          </>
        ) : kind === 'pill' ? (
          <>
            <path d="M16 32 32 16a8 8 0 0 1 11 11L27 43A8 8 0 0 1 16 32Z" />
            <path d="m24 24 8 8" />
          </>
        ) : kind === 'drop' ? (
          <>
            <path d="M24 6s13 14 13 24a13 13 0 0 1-26 0C11 20 24 6 24 6Z" />
            <path d="M19 31c1 3 3 5 7 5" />
          </>
        ) : kind === 'pulse' ? (
          <>
            <path d="M5 25h9l4-9 7 19 5-10h13" />
            <circle cx="24" cy="24" r="18" />
          </>
        ) : kind === 'scale' ? (
          <>
            <path d="M24 8v32M13 16h22M15 16l-7 12h14l-7-12ZM33 16l-7 12h14l-7-12Z" />
          </>
        ) : kind === 'clipboard' ? (
          <>
            <rect height="30" rx="7" width="27" x="11" y="12" />
            <path d="M19 12c1-4 9-4 10 0M18 22h13M18 29h10" />
          </>
        ) : kind === 'spark' ? (
          <>
            <path d="M24 5v12M24 31v12M5 24h12M31 24h12" />
            <path d="m13 13 7 7M28 28l7 7M35 13l-7 7M20 28l-7 7" />
          </>
        ) : (
          <>
            <rect height="32" rx="7" width="25" x="12" y="8" />
            <path d="M18 17h12M18 24h12M18 31h8" />
          </>
        )}
      </g>
    </svg>
  );
}

function MockIllustration({
  kind,
  small
}: {
  kind: IllustrationKind;
  small?: boolean;
}) {
  const accent = kind === 'pill' ? '#F4BFCB' : kind === 'calculator' ? '#CFE1FF' : '#CFEDEA';

  return (
    <svg
      aria-hidden="true"
      className={small ? 'illustration small' : 'illustration'}
      viewBox="0 0 164 150"
    >
      <rect fill="#FFF6D8" height="58" rx="29" width="118" x="23" y="73" />
      <circle cx="51" cy="39" fill="#E7D8FA" r="23" />
      <circle cx="111" cy="42" fill={accent} r="27" />
      <path
        d="M44 92c1-24 18-42 42-42s40 18 42 42"
        fill="#F8F3FF"
        stroke="#292334"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M63 64c5 7 12 10 21 10s17-3 23-10"
        fill="none"
        stroke="#292334"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <circle cx="72" cy="84" fill="#292334" r="3" />
      <circle cx="101" cy="84" fill="#292334" r="3" />
      <path
        d="M77 101c6 5 14 5 20 0"
        fill="none"
        stroke="#292334"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M52 119h68"
        fill="none"
        stroke="#292334"
        strokeLinecap="round"
        strokeWidth="4"
      />
      {kind === 'calculator' ? (
        <g transform="translate(103 82)">
          <rect fill="#CFE1FF" height="43" rx="9" stroke="#292334" strokeWidth="4" width="35" />
          <path
            d="M8 11h19M9 22h3M18 22h3M26 22h1M9 32h3M18 32h3M26 32h1"
            stroke="#292334"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </g>
      ) : kind === 'pill' ? (
        <g transform="translate(100 84)">
          <path
            d="M6 30 30 6a10 10 0 0 1 14 14L20 44A10 10 0 0 1 6 30Z"
            fill="#F4BFCB"
            stroke="#292334"
            strokeWidth="4"
          />
          <path d="m18 18 14 14" stroke="#292334" strokeLinecap="round" strokeWidth="4" />
        </g>
      ) : kind === 'chat' ? (
        <path
          d="M100 84c22 0 36 10 36 24 0 12-11 22-28 24l-15 11 4-13c-12-4-21-12-21-23 0-14 10-23 24-23Z"
          fill="#E7D8FA"
          stroke="#292334"
          strokeLinejoin="round"
          strokeWidth="4"
        />
      ) : (
        <path
          d="M113 95h22M124 84v22"
          fill="none"
          stroke="#292334"
          strokeLinecap="round"
          strokeWidth="4"
        />
      )}
      <path
        d="M33 71c-8 3-13 10-13 18M140 68c7 5 10 11 9 19"
        fill="none"
        stroke="#292334"
        strokeLinecap="round"
        strokeWidth="4"
      />
    </svg>
  );
}

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function copyText(value: string) {
  if (!navigator.clipboard) {
    return;
  }

  navigator.clipboard.writeText(value).catch(() => undefined);
}

function loadNotes(): QuickNote[] {
  try {
    const raw = window.localStorage.getItem(NOTE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as QuickNote[]) : [];
  } catch {
    return [];
  }
}
