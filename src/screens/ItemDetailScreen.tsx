import { useCallback, useEffect, useState, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as Clipboard from 'expo-clipboard';
import {
  RouteProp,
  useNavigation,
  useRoute
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { DataTable } from '../components/DataTable';
import { EmptyState } from '../components/EmptyState';
import { IconThumbnail } from '../components/IconThumbnail';
import { ScreenContainer } from '../components/ScreenContainer';
import { getGrupoForScale } from '../data/escalasGrupos';
import {
  getFavoriteIds,
  getItemById,
  registerRecentItem,
  toggleFavorite
} from '../services/contentService';
import { getCalculatorById } from '../calculators/registry';
import { InputField, ResultCard } from './CalculatorScreen';
import type { CalculatorValues, CalculatorResult } from '../calculators/types';
import {
  buildItemDetailSections,
  getReadableContentType,
  type DetailBlock,
  type DetailSection
} from '../services/itemDetailSections';
import {
  getCategoryImageIcon,
  getContentTypeIcon,
  getContentTypeImageIcon
} from '../services/iconService';
import {
  colors,
  radius,
  sharedStyles,
  spacing,
  typography
} from '../theme';
import { RootStackParamList } from '../navigation/types';
import { ClinicalItem } from '../types/content';

type ItemDetailRoute = RouteProp<RootStackParamList, 'ItemDetail'>;
type ItemDetailNavigation = NativeStackNavigationProp<
  RootStackParamList,
  'ItemDetail'
>;

export function ItemDetailScreen() {
  const route = useRoute<ItemDetailRoute>();
  const navigation = useNavigation<ItemDetailNavigation>();
  const [item, setItem] = useState<ClinicalItem | null>(null);
  const [favorite, setFavorite] = useState(false);

  const loadItem = useCallback(async () => {
    const [itemRow, favoriteIds] = await Promise.all([
      getItemById(route.params.itemId),
      getFavoriteIds()
    ]);

    if (itemRow) {
      await registerRecentItem(itemRow.id);
    }

    setItem(itemRow);
    setFavorite(favoriteIds.includes(route.params.itemId));
  }, [route.params.itemId]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  useEffect(() => {
    if (item) {
      navigation.setOptions({ title: item.title });
    }
  }, [item, navigation]);

  async function handleToggleFavorite() {
    if (!item) {
      return;
    }

    const isFavorite = await toggleFavorite(item.id);
    setFavorite(isFavorite);
  }

  if (!item) {
    return (
      <ScreenContainer scroll>
        <EmptyState
          message="Este conteúdo não foi encontrado no banco local."
          title="Item indisponível"
        />
      </ScreenContainer>
    );
  }

  const isScale = item.type === 'escala';
  const isEvolucao = item.type === 'evolucao';
  const grupo = isScale ? getGrupoForScale(item.id) : undefined;
  const sections = buildItemDetailSections(item);

  if (isEvolucao) {
    return (
      <EvolutionDetail
        favorite={favorite}
        item={item}
        onToggleFavorite={handleToggleFavorite}
        sections={sections}
      />
    );
  }

  if (isScale) {
    return (
      <ScaleDetail
        favorite={favorite}
        grupo={grupo}
        item={item}
        onToggleFavorite={handleToggleFavorite}
        sections={sections}
      />
    );
  }

  return (
    <GenericDetail
      favorite={favorite}
      item={item}
      onToggleFavorite={handleToggleFavorite}
      sections={sections}
    />
  );
}

// ─────────────────────────────────────────────────────────────
// Scale Detail (universe-style)
// ─────────────────────────────────────────────────────────────

type ScaleDetailProps = {
  favorite: boolean;
  grupo: ReturnType<typeof getGrupoForScale>;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function InlineCalculator({ accent, calculator }: { accent: string, calculator: any }) {
  const [open, setOpen] = useState(false);
  const [rawValues, setRawValues] = useState<Record<string, string>>({});

  const result = useMemo<CalculatorResult | null>(() => {
    const values: CalculatorValues = {};
    let allFilled = true;
    for (const input of calculator.inputs) {
      const raw = rawValues[input.id];
      if (raw == null || raw === '') {
        allFilled = false;
        break;
      }
      const num = Number(raw.replace(',', '.'));
      if (Number.isNaN(num)) {
        allFilled = false;
        break;
      }
      values[input.id] = num;
    }
    if (!allFilled) return null;
    return calculator.compute(values);
  }, [calculator, rawValues]);

  if (!open) {
    return (
      <Pressable 
        style={[scaleStyles.calcToggle, { borderColor: accent, backgroundColor: accent + '22' }]} 
        onPress={() => setOpen(true)}
      >
        <Ionicons name="calculator" size={20} color={accent} />
        <Text style={[scaleStyles.calcToggleText, { color: accent }]}>Calcular {calculator.title}</Text>
      </Pressable>
    );
  }

  return (
    <View style={[scaleStyles.calcContainer, { borderColor: accent + '55' }]}>
      <View style={scaleStyles.calcHeader}>
        <Text style={scaleStyles.calcTitle}>Gerador de Evolução</Text>
        <Pressable onPress={() => setOpen(false)} style={scaleStyles.calcClose}>
          <Ionicons name="close" size={20} color={colors.textSoft} />
        </Pressable>
      </View>
      <View style={scaleStyles.calcBody}>
        <Text style={{color: colors.textSoft, fontSize: 13, marginBottom: spacing.md}}>
          Preencha os dados abaixo para gerar o texto da sua evolução automaticamente.
        </Text>
        {calculator.inputs.map((input: any) => (
          <InputField
            key={input.id}
            accent={accent}
            input={input}
            value={rawValues[input.id] ?? ''}
            onChange={(val) => setRawValues(prev => ({ ...prev, [input.id]: val }))}
          />
        ))}
      </View>
      {result ? (
        <View style={[scaleStyles.calcResultCard, { borderColor: accent + '66', backgroundColor: accent + '11' }]}>
          <Text style={[scaleStyles.calcResultText, { color: colors.text }]}>{result.interpretation}</Text>
          <Pressable 
            style={[scaleStyles.copyButton, { backgroundColor: accent }]}
            onPress={async () => {
              if (result.interpretation) {
                await Clipboard.setStringAsync(result.interpretation);
                alert('Evolução copiada para a área de transferência!');
              }
            }}
          >
            <Ionicons name="copy-outline" size={18} color="#fff" />
            <Text style={scaleStyles.copyButtonText}>Copiar Evolução</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────
// Evolution Detail (nova aba de evoluções com gerador e modelo)
// ─────────────────────────────────────────────────────────────

type EvolutionDetailProps = {
  favorite: boolean;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function EvolutionDetail({ favorite, item, onToggleFavorite, sections }: EvolutionDetailProps) {
  const accent = item.category_color ?? colors.primary;
  const calculator = getCalculatorById(item.id);
  
  // Pegando a seção de "Modelo base" ou similar para dar destaque de cópia
  const modeloSection = sections.find(s => s.title.toLowerCase().includes('modelo base') || s.title.toLowerCase().includes('exemplo'));
  const outrasSecoes = sections.filter(s => s !== modeloSection);

  return (
    <ScreenContainer scroll>
      <View style={[scaleStyles.hero, { backgroundColor: accent + '15', borderColor: accent + '66' }]}>
        <View style={scaleStyles.heroTop}>
          <View style={[scaleStyles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '99' }]}>
            <Ionicons color={accent} name="document-text" size={28} />
          </View>
          <View style={scaleStyles.heroCopy}>
            <Text style={[scaleStyles.heroEyebrow, { color: accent }]}>
              {item.patient_profile?.toUpperCase() ?? 'EVOLUÇÃO'}
            </Text>
            <Text style={scaleStyles.heroTitle}>{item.title}</Text>
          </View>
        </View>
        <Text style={scaleStyles.heroSubtitle}>{item.subtitle}</Text>
      </View>

      {/* Gerador Interativo */}
      {calculator ? (
        <View style={{ marginTop: spacing.lg }}>
          <InlineCalculator accent={accent} calculator={calculator} />
        </View>
      ) : null}

      {/* Cartão do Modelo Base Fixo para Copiar */}
      {modeloSection ? (
        <View style={[evoStyles.modelCard, { borderColor: accent + '55', marginTop: calculator ? spacing.md : spacing.lg }]}>
          <View style={evoStyles.modelHeader}>
            <Ionicons name="clipboard-outline" size={20} color={accent} />
            <Text style={evoStyles.modelTitle}>Modelo Padrão</Text>
          </View>
          <Text style={evoStyles.modelBody}>{modeloSection.body}</Text>
          <Pressable 
            style={[evoStyles.copyButton, { borderColor: accent }]}
            onPress={async () => {
              await Clipboard.setStringAsync(modeloSection.body);
              alert('Modelo copiado para a área de transferência!');
            }}
          >
            <Ionicons name="copy-outline" size={16} color={accent} />
            <Text style={[evoStyles.copyText, { color: accent }]}>Copiar Modelo</Text>
          </Pressable>
        </View>
      ) : null}

      {/* Diretrizes Clínicas - Clean View */}
      {outrasSecoes.length > 0 ? (
        <View style={evoStyles.guidelinesContainer}>
          <Text style={evoStyles.guidelinesHeader}>Diretrizes Clínicas</Text>
          {outrasSecoes.map((section, idx) => (
            <View key={idx} style={evoStyles.guideSection}>
              <Text style={[evoStyles.guideTitle, { color: accent }]}>{section.title}</Text>
              <Text style={evoStyles.guideBody}>{section.body}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScreenContainer>
  );
}

const evoStyles = StyleSheet.create({
  modelCard: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderRadius: 14,
    padding: spacing.md,
  },
  modelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.sm,
  },
  modelTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.text,
  },
  modelBody: {
    fontSize: 14,
    color: colors.textSoft,
    lineHeight: 22,
    fontStyle: 'italic',
    marginBottom: spacing.md,
    backgroundColor: colors.elevated,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderWidth: 1.5,
    borderRadius: 10,
    backgroundColor: colors.elevated
  },
  copyText: {
    fontSize: 14,
    fontWeight: '800'
  },
  guidelinesContainer: {
    marginTop: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderColor: colors.border
  },
  guidelinesHeader: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
    marginBottom: spacing.md
  },
  guideSection: {
    marginBottom: spacing.md
  },
  guideTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 4
  },
  guideBody: {
    fontSize: 14,
    color: colors.textSoft,
    lineHeight: 22
  }
});

function ScaleDetail({ favorite, grupo, item, onToggleFavorite, sections }: ScaleDetailProps) {
  const accent = grupo?.color ?? colors.accent;

  return (
    <ScreenContainer scroll>
      <View
        style={[
          scaleStyles.hero,
          {
            backgroundColor: accent + '15',
            borderColor: accent + '66'
          }
        ]}
      >
        <View style={scaleStyles.heroTop}>
          {grupo ? (
            <View style={[scaleStyles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '99' }]}>
              <Ionicons color={accent} name={grupo.icon} size={28} />
            </View>
          ) : (
            <View style={[scaleStyles.heroIcon, { backgroundColor: accent + '22', borderColor: accent + '99' }]}>
              <Ionicons color={accent} name="layers-outline" size={28} />
            </View>
          )}

          <View style={scaleStyles.heroCopy}>
            {grupo ? (
              <Text style={[scaleStyles.heroEyebrow, { color: accent }]}>
                {grupo.name.toUpperCase()}
              </Text>
            ) : (
              <Text style={[scaleStyles.heroEyebrow, { color: accent }]}>ESCALA</Text>
            )}
            <Text style={scaleStyles.heroTitle}>{item.title}</Text>
          </View>
        </View>

        <Text style={scaleStyles.heroSubtitle}>{item.subtitle}</Text>

        <View style={scaleStyles.heroMeta}>
          {item.patient_profile ? (
            <View style={[scaleStyles.metaPill, { borderColor: accent + '55' }]}>
              <Ionicons color={accent} name="person-outline" size={13} />
              <Text style={scaleStyles.metaText}>{item.patient_profile}</Text>
            </View>
          ) : null}

          <Pressable
            onPress={onToggleFavorite}
            style={[
              scaleStyles.metaPill,
              favorite && { backgroundColor: accent, borderColor: accent }
            ]}
          >
            <Ionicons
              color={favorite ? colors.background : accent}
              name={favorite ? 'star' : 'star-outline'}
              size={13}
            />
            <Text style={[scaleStyles.metaText, favorite && { color: colors.background }]}>
              {favorite ? 'Salvo' : 'Salvar'}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Calculadora Inline Oculta */}
      {(() => {
        const calculator = getCalculatorById(item.id);
        if (calculator) {
          return (
            <View style={{ marginTop: spacing.lg }}>
              <InlineCalculator accent={accent} calculator={calculator} />
            </View>
          );
        }
        return null;
      })()}

      <View style={scaleStyles.sectionList}>
        {sections.map((section, index) => (
          <ScaleSection
            accent={accent}
            index={index}
            key={`${section.title}-${index}`}
            section={section}
          />
        ))}
      </View>
    </ScreenContainer>
  );
}

function ScaleSection({
  accent,
  index,
  section
}: {
  accent: string;
  index: number;
  section: DetailSection;
}) {
  const tone = getSectionTone(section.tone, accent);

  return (
    <View
      style={[
        scaleStyles.sectionCard,
        { borderColor: tone.border, backgroundColor: tone.bg }
      ]}
    >
      <View style={scaleStyles.sectionHeader}>
        <View style={[scaleStyles.sectionBadge, { backgroundColor: tone.badge }]}>
          <Ionicons color={tone.icon} name={tone.iconName} size={16} />
        </View>
        <Text style={scaleStyles.sectionStep}>
          ETAPA {String(index + 1).padStart(2, '0')}
        </Text>
      </View>

      <Text style={scaleStyles.sectionTitle}>{section.title}</Text>

      <View style={scaleStyles.sectionBody}>
        {section.blocks.map((block, blockIndex) => (
          <BlockRenderer
            accent={accent}
            block={block}
            key={`${index}-${blockIndex}`}
          />
        ))}
      </View>
    </View>
  );
}

function BlockRenderer({ accent, block }: { accent: string; block: DetailBlock }) {
  if (block.kind === 'table') {
    return (
      <DataTable
        accentColor={accent}
        caption={block.caption}
        headers={block.headers}
        rows={block.rows}
      />
    );
  }

  if (block.kind === 'bullets') {
    return (
      <View style={scaleStyles.bulletList}>
        {block.items.map((item, index) => (
          <View key={index} style={scaleStyles.bulletRow}>
            <View style={[scaleStyles.bulletDot, { backgroundColor: accent }]} />
            <Text style={scaleStyles.bulletText}>{item}</Text>
          </View>
        ))}
      </View>
    );
  }

  return <Text style={scaleStyles.bodyText}>{block.text}</Text>;
}

function getSectionTone(tone: DetailSection['tone'], accent: string) {
  switch (tone) {
    case 'accent':
      return {
        badge: accent + '33',
        bg: colors.elevated,
        border: accent + '55',
        icon: accent,
        iconName: 'help-circle-outline' as const
      };
    case 'success':
      return {
        badge: colors.success + '33',
        bg: colors.elevated,
        border: colors.success + '55',
        icon: colors.success,
        iconName: 'checkmark-circle-outline' as const
      };
    case 'highlight':
      return {
        badge: colors.accent + '33',
        bg: colors.elevated,
        border: colors.accent + '66',
        icon: colors.accent,
        iconName: 'sparkles-outline' as const
      };
    default:
      return {
        badge: colors.subtle,
        bg: colors.surface,
        border: colors.border,
        icon: colors.muted,
        iconName: 'information-circle-outline' as const
      };
  }
}

const scaleStyles = StyleSheet.create({
  bodyText: {
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 22
  },
  bulletDot: {
    borderRadius: 4,
    height: 7,
    marginTop: 8,
    width: 7
  },
  bulletList: {
    gap: 8
  },
  bulletRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 10
  },
  bulletText: {
    color: colors.textSoft,
    flex: 1,
    fontSize: 14,
    lineHeight: 21
  },
  hero: {
    borderRadius: 14,
    borderWidth: 1.5,
    marginTop: spacing.sm,
    padding: spacing.lg
  },
  heroCopy: {
    flex: 1
  },
  heroEyebrow: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 4
  },
  heroIcon: {
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1.5,
    height: 56,
    justifyContent: 'center',
    width: 56
  },
  heroMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: spacing.md
  },
  heroSubtitle: {
    color: colors.textSoft,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.md
  },
  heroTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 28
  },
  heroTop: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md
  },
  metaPill: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6
  },
  metaText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700'
  },
  sectionBadge: {
    alignItems: 'center',
    borderRadius: 10,
    height: 32,
    justifyContent: 'center',
    width: 32
  },
  sectionBody: {
    gap: 10
  },
  sectionCard: {
    borderRadius: 14,
    borderWidth: 1.5,
    padding: spacing.lg
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8
  },
  sectionList: {
    gap: spacing.md,
    marginTop: spacing.lg
  },
  sectionStep: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
    marginBottom: spacing.sm
  },
  calcToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderWidth: 1.5,
    borderRadius: 14,
  },
  calcToggleText: {
    fontSize: 16,
    fontWeight: '800'
  },
  calcContainer: {
    borderWidth: 1.5,
    borderRadius: 14,
    padding: spacing.md,
    backgroundColor: colors.surface
  },
  calcHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md
  },
  calcTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.text
  },
  calcClose: {
    padding: 4
  },
  calcBody: {
    marginBottom: spacing.sm
  },
  calcResultCard: {
    marginTop: spacing.sm,
    borderWidth: 1.5,
    borderRadius: 12,
    padding: spacing.md
  },
  calcResultText: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: spacing.md,
    fontStyle: 'italic'
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10
  },
  copyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800'
  }
});

// ─────────────────────────────────────────────────────────────
// Generic detail for other content types (admissão, alta, etc.)
// ─────────────────────────────────────────────────────────────

type GenericDetailProps = {
  favorite: boolean;
  item: ClinicalItem;
  onToggleFavorite: () => void;
  sections: DetailSection[];
};

function GenericDetail({ favorite, item, onToggleFavorite, sections }: GenericDetailProps) {
  const accentColor = item.category_color ?? colors.primary;
  const contentType = getReadableContentType(item.type);
  const typeIconSource =
    getContentTypeImageIcon(item.type) ?? getCategoryImageIcon(item.category_id);
  const tags = item.tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  return (
    <ScreenContainer scroll>
      <View style={[sharedStyles.cardElevated, styles.heroCard]}>
        <View style={styles.heroHeader}>
          {typeIconSource ? (
            <IconThumbnail
              accentColor={accentColor}
              iconSource={typeIconSource}
              label={contentType.slice(0, 2).toUpperCase()}
              size="md"
            />
          ) : (
            <View style={[styles.typeIcon, { borderColor: accentColor }]}>
              <Ionicons
                color={accentColor}
                name={getContentTypeIcon(item.type)}
                size={24}
              />
            </View>
          )}

          <View style={styles.heroCopy}>
            <Text style={[styles.category, { color: accentColor }]}>
              {item.category_name ?? item.category_id}
            </Text>
            <Text style={styles.title}>{item.title}</Text>
          </View>
        </View>

        <Text style={styles.subtitle}>{item.subtitle}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaPill}>
            <Ionicons color={colors.primaryMuted} name="document-text-outline" size={14} />
            <Text style={styles.metaText}>{contentType}</Text>
          </View>

          {item.patient_profile ? (
            <View style={styles.metaPill}>
              <Ionicons color={colors.accentSoft} name="person-outline" size={14} />
              <Text style={styles.metaText}>{item.patient_profile}</Text>
            </View>
          ) : null}
        </View>

        <Pressable
          onPress={onToggleFavorite}
          style={[
            styles.favoriteButton,
            favorite ? sharedStyles.primaryButton : sharedStyles.secondaryButton
          ]}
        >
          <Ionicons
            color={favorite ? colors.background : colors.text}
            name={favorite ? 'star' : 'star-outline'}
            size={18}
          />
          <Text
            style={[
              styles.favoriteText,
              favorite && styles.favoriteTextActive
            ]}
          >
            {favorite ? 'Salvo nos favoritos' : 'Salvar nos favoritos'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.sectionList}>
        {sections.map((section, index) => (
          <View
            key={`${section.title}-${index}`}
            style={[
              sharedStyles.card,
              styles.contentCard,
              section.tone === 'highlight' && styles.highlightCard
            ]}
          >
            <View style={styles.sectionHeader}>
              <View
                style={[
                  styles.sectionIndex,
                  section.tone === 'highlight' && styles.sectionIndexActive
                ]}
              >
                <Text
                  style={[
                    styles.sectionIndexText,
                    section.tone === 'highlight' && styles.sectionIndexTextActive
                  ]}
                >
                  {String(index + 1).padStart(2, '0')}
                </Text>
              </View>

              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>

            <Text style={styles.body}>{section.body}</Text>
          </View>
        ))}
      </View>

      {tags.length > 0 ? (
        <View style={styles.tagBlock}>
          <Text style={styles.tagTitle}>Tags</Text>
          <View style={styles.tagRow}>
            {tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  body: {
    ...typography.body,
    color: colors.textSoft,
    lineHeight: 23
  },
  category: {
    ...sharedStyles.eyebrow,
    marginBottom: spacing.xs
  },
  contentCard: {
    gap: spacing.sm
  },
  favoriteButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.lg
  },
  favoriteText: {
    ...typography.button,
    color: colors.text
  },
  favoriteTextActive: {
    color: colors.background
  },
  heroCard: {
    marginTop: spacing.sm
  },
  heroCopy: {
    flex: 1
  },
  heroHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: spacing.md
  },
  highlightCard: {
    borderColor: colors.primary
  },
  metaPill: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md
  },
  metaText: {
    ...typography.caption,
    color: colors.textSoft
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm
  },
  sectionIndex: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    height: 28,
    justifyContent: 'center',
    width: 36
  },
  sectionIndexActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary
  },
  sectionIndexText: {
    ...typography.caption,
    color: colors.muted
  },
  sectionIndexTextActive: {
    color: colors.background
  },
  sectionList: {
    gap: spacing.md,
    marginTop: spacing.md
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.text,
    flex: 1,
    fontSize: 18
  },
  subtitle: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.md
  },
  tag: {
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  tagBlock: {
    marginTop: spacing.lg
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md
  },
  tagText: {
    ...typography.caption,
    color: colors.textSoft
  },
  tagTitle: {
    ...sharedStyles.eyebrow,
    marginBottom: spacing.sm
  },
  title: {
    ...typography.screenTitle,
    color: colors.text
  },
  typeIcon: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderRadius: radius.md,
    borderWidth: 1,
    height: 48,
    justifyContent: 'center',
    width: 48
  }
});
