import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { radius, spacing, typography, useAppTheme } from '../theme';

type DataTableProps = {
  headers: string[];
  rows: string[][];
  caption?: string;
  accentColor?: string;
};

const MIN_WIDTH = 88;
const MAX_WIDTH = 220;
const FIRST_COL_MIN = 120;
const CHAR_WIDTH = 7;
const CELL_PADDING = 28;

function computeColumnWidths(headers: string[], rows: string[][]): number[] {
  return headers.map((header, colIndex) => {
    const allCells = [header, ...rows.map((row) => row[colIndex] ?? '')];
    const longestWord = allCells.reduce((max, cell) => {
      const words = cell.split(/\s+/);
      const longest = words.reduce((wMax, w) => Math.max(wMax, w.length), 0);
      return Math.max(max, longest);
    }, 0);
    const avgLength = allCells.reduce((sum, cell) => sum + cell.length, 0) / allCells.length;
    const targetLength = Math.max(longestWord, Math.min(avgLength * 1.4, 28));
    const minForCol = colIndex === 0 ? FIRST_COL_MIN : MIN_WIDTH;
    const computed = Math.round(targetLength * CHAR_WIDTH + CELL_PADDING);
    return Math.max(minForCol, Math.min(MAX_WIDTH, computed));
  });
}

export function DataTable({ headers, rows, caption, accentColor }: DataTableProps) {
  const { colors } = useAppTheme();
  const accent = accentColor ?? colors.primary;
  const columnWidths = computeColumnWidths(headers, rows);

  return (
    <View style={styles.wrapper}>
      {caption ? <Text style={[styles.caption, { color: colors.textSecondary }]}>{caption}</Text> : null}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[styles.scroll, { borderColor: colors.border }]}
      >
        <View style={styles.table}>
          <View style={[styles.headerRow, { backgroundColor: colors.subtle, borderBottomColor: accent + 'AA' }]}>
            {headers.map((header, index) => (
              <View
                key={`h-${index}`}
                style={[styles.headerCell, { width: columnWidths[index] }]}
              >
                <Text style={[styles.headerText, { color: accent }]}>
                  {header}
                </Text>
              </View>
            ))}
          </View>

          {rows.map((row, rowIndex) => (
            <View
              key={`r-${rowIndex}`}
              style={[
                styles.row,
                { backgroundColor: colors.card, borderBottomColor: colors.border },
                rowIndex % 2 === 1 && { backgroundColor: colors.background },
                rowIndex === rows.length - 1 && styles.rowLast
              ]}
            >
              {headers.map((_, cellIndex) => (
                <View
                  key={`c-${rowIndex}-${cellIndex}`}
                  style={[styles.cell, { width: columnWidths[cellIndex] }]}
                >
                  <Text
                    style={[
                      styles.cellText,
                      { color: colors.textSecondary },
                      cellIndex === 0 && { color: colors.text, fontWeight: '700' }
                    ]}
                  >
                    {row[cellIndex] ?? ''}
                  </Text>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  caption: {
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 6
  },
  cell: {
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  cellText: {
    ...typography.body,
    fontSize: 13,
    lineHeight: 18
  },
  headerCell: {
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  headerRow: {
    borderBottomWidth: 2,
    flexDirection: 'row'
  },
  headerText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.3,
    textTransform: 'uppercase'
  },
  row: {
    borderBottomWidth: 1,
    flexDirection: 'row'
  },
  rowLast: {
    borderBottomWidth: 0
  },
  scroll: {
    borderRadius: radius.md,
    borderWidth: 1,
    overflow: 'hidden'
  },
  table: {
    flexDirection: 'column'
  },
  wrapper: {
    marginVertical: spacing.sm
  }
});
