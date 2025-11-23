import React from 'react';
import { View, Text } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { SpecificationFilter } from '@/src/components/SpecificationFilter';

// Mock DropDownPicker to render all items directly in the tree
jest.mock('react-native-dropdown-picker', () => {
  const React = require('react');
  const { View, Text } = require('react-native');

  return ({ items, setValue }: any) => (
    <View>
      {items.map((item: any) => (
        <Text key={item.value} onPress={() => setValue(() => item.value)}>
          {item.label}
        </Text>
      ))}
    </View>
  );
});

const filters = [
  {
    key: 'gender',
    title: 'Gender',
    options: [
      { label: 'Male', value: 'Male' },
      { label: 'Female', value: 'Female' },
    ],
  },
  {
    key: 'size',
    title: 'Size',
    options: [
      { label: 'Small', value: 'S' },
      { label: 'Medium', value: 'M' },
    ],
  },
];

describe('SpecificationFilter', () => {
  it('renders all filters', () => {
    const { getByText } = render(
      <SpecificationFilter filters={filters} onChange={() => {}} />
    );
    expect(getByText('Gender')).toBeTruthy();
    expect(getByText('Size')).toBeTruthy();
  });

  it('calls onChange when a value is selected', () => {
    const onChangeMock = jest.fn();
    const { getByText } = render(
      <SpecificationFilter filters={filters} onChange={onChangeMock} />
    );

    // Open dropdown and select item (mock renders all items directly)
    fireEvent.press(getByText('Male'));

    expect(onChangeMock).toHaveBeenCalledWith(
      expect.objectContaining({ gender: 'Male' })
    );
  });

  it('allows selecting multiple filters independently', () => {
    const onChangeMock = jest.fn();
    const { getByText } = render(
      <SpecificationFilter filters={filters} onChange={onChangeMock} />
    );

    fireEvent.press(getByText('Male'));
    fireEvent.press(getByText('Medium'));

    expect(onChangeMock).toHaveBeenCalledWith(
      expect.objectContaining({ gender: 'Male', size: 'All' })
    );

    expect(onChangeMock).toHaveBeenCalledWith(
      expect.objectContaining({ gender: 'Male', size: 'M' })
    );
  });
});
