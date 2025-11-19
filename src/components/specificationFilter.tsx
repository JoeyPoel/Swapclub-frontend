import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { lightTheme } from '@/src/theme/theme';

const theme = lightTheme;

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
  const [selected, setSelected] = useState<Record<string, any>>(
    filters.reduce((acc, f) => ({ ...acc, [f.key]: 'All' }), {})
  );

  const handleChange = (key: string, value: any) => {
    const updated = { ...selected, [key]: value };
    setSelected(updated);
    onChange(updated);
  };

  return (
    <View style={styles.container}>
      {filters.map((filter) => (
        <View key={filter.key} style={styles.dropdownContainer}>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={selected[filter.key]}
              onValueChange={(value) => handleChange(filter.key, value)}
              style={styles.picker}
            >
              {/* Placeholder → All */}
              <Picker.Item label={filter.title} value="All" />

              {filter.options.map((opt) => (
                <Picker.Item key={String(opt.value)} label={opt.label} value={opt.value} />
              ))}
            </Picker>
          </View>
        </View>
      ))}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: theme.colors.cardBackground,
    borderRadius: 10,
    marginVertical: 10,
    gap: 10,
  },
  dropdownContainer: {
    flex: 1,
  },
  pickerWrapper: {
    backgroundColor: theme.colors.dropdownBackground,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: theme.colors.dropdownBorder,
    overflow: 'hidden',
  },
  picker: {
    height: 42,
    color: theme.colors.primary,
  },
});
