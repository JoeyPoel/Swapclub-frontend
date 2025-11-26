import { useTheme } from '@/src/theme/ThemeContext';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

interface Option {
  label: string;
  value: any;
}

interface Filter {
  key: string;
  title: string;
  options: Option[];
}

interface SpecificationFilterProps {
  filters: Filter[];
  onChange: (filters: Record<string, any>) => void;
}

export const SpecificationFilter: React.FC<SpecificationFilterProps> = ({ filters, onChange }) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [selected, setSelected] = useState<Record<string, any>>(
    filters.reduce((acc, f) => ({ ...acc, [f.key]: 'All' }), {})
  );

  const [open, setOpen] = useState<Record<string, boolean>>(
    filters.reduce((acc, f) => ({ ...acc, [f.key]: false }), {})
  );

  const handleChange = (key: string, value: any) => {
    const updated = { ...selected, [key]: value };
    setSelected(updated);
    onChange(updated);
  };

  return (
    <View style={styles.container}>
      {filters.map((filter, index) => (
        <View key={filter.key} style={styles.dropdownWrapper}>
          <DropDownPicker
            open={open[filter.key]}
            value={selected[filter.key]}
            items={[{ label: filter.title, value: 'All' }, ...filter.options]}
            setOpen={(isOpen) =>
              setOpen((prev) => ({ ...prev, [filter.key]: Boolean(isOpen) }))
            }
            setValue={(cb) => {
              const value = cb(selected[filter.key]);
              handleChange(filter.key, value);
            }}
            style={styles.dropdown}
            containerStyle={styles.dropdownOuterContainer}
            dropDownContainerStyle={[styles.dropdownContainer, { elevation: 8 }]}
            textStyle={{ color: theme.colors.dropdownText }}
            labelStyle={{ color: theme.colors.dropdownText }}
            zIndex={9999 - index}
            zIndexInverse={index}
            theme={theme.colors.background === '#18181B' ? 'DARK' : 'LIGHT'}
          />
        </View>
      ))}
    </View>
  );
};

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 14,
    marginVertical: 8,
    marginTop: -10,
    gap: 8,
  },
  dropdownWrapper: {
    flex: 1,
  },
  dropdown: {
    backgroundColor: theme.colors.dropdownBackground,
    borderColor: theme.colors.dropdownBorder,
    borderWidth: 1,
    borderRadius: 12,
    height: 28,
    minHeight: 28,
    paddingHorizontal: 8,
  },
  dropdownOuterContainer: {
    height: 30,
  },
  dropdownContainer: {
    backgroundColor: theme.colors.dropdownBackground,
    borderColor: theme.colors.dropdownBorder,
    borderWidth: 1,
    borderRadius: 12,
  },
});
