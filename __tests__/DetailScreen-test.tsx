import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import ItemInformation from '../src/components/ItemInformation';
import GradingInformation from '@/src/components/GradingInformation';
import Description from '@/src/components/Description';
import AttributeBox from '@/src/components/AttributeBox';

const MockIcon = ({ size, color }: { size: number; color: string }) => {
  return <Text testID="mock-icon">{`icon-${size}-${color}`}</Text>;
};

describe('ItemInformation Component', () => {
  it('renders all entries with label and value', () => {
    const entries = [
      { label: 'License Plate', value: 'AB-123', icon: MockIcon },
      { label: 'Address', value: '123 Main St' },
    ];

    render(<ItemInformation entries={entries} />);

    expect(screen.getByText('License Plate')).toBeTruthy();
    expect(screen.getByText('AB-123')).toBeTruthy();
    expect(screen.getByText('Address')).toBeTruthy();
    expect(screen.getByText('123 Main St')).toBeTruthy();
  });

  it('renders icons when provided', () => {
    const entries = [{ label: 'Test', value: 'Value', icon: MockIcon }];

    render(<ItemInformation entries={entries} />);

    expect(screen.getByTestId('mock-icon')).toBeTruthy();
  });

  it('matches snapshot', () => {
    const entries = [{ label: 'Test', value: 'Value' }];

    const tree = render(<ItemInformation entries={entries} />).toJSON();

    expect(tree).toMatchSnapshot();
  });
});

describe('GradingInformation Component', () => {
  it('renders rows and columns correctly', () => {
    const entries = [
      [
        { label: 'Fabric Quality', value: 'Good' },
        { label: 'Color Condition', value: 'Excellent' },
        { label: 'Stitching', value: 'Strong' },
      ],
      [
        { label: 'Wear Level', value: 'Low' },
        { label: 'Cleanliness', value: 'High' },
        { label: 'Odor', value: 'None' },
      ],
      [
        { label: 'Material Durability', value: 'Robust' },
        { label: 'Color Fading', value: 'Minimal' },
        { label: 'Overall Condition', value: 'Like New' },
      ],
    ];

    render(<GradingInformation entries={entries} />);

    expect(screen.getByText('Fabric Quality')).toBeTruthy();
    expect(screen.getByText('Good')).toBeTruthy();
    expect(screen.getByText('Color Condition')).toBeTruthy();
    expect(screen.getByText('Excellent')).toBeTruthy();
    expect(screen.getByText('Wear Level')).toBeTruthy();
    expect(screen.getByText('Low')).toBeTruthy();
  });

  it('matches snapshot', () => {
    const entries = [[{ label: 'Test', value: 'Value' }]];

    const tree = render(<GradingInformation entries={entries} />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

describe('Description Component', () => {
  it('renders description label and text', () => {
    render(<Description description="A cool product" />);

    expect(screen.getByText('Description')).toBeTruthy();
    expect(screen.getByText('A cool product')).toBeTruthy();
  });

  it('matches snapshot', () => {
    const tree = render(<Description description="Snapshot test" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

describe('AttributeBox Component', () => {
  it('renders all entries with label and value', () => {
    const entries = [
      { label: 'Size', value: 'M' },
        { label: 'Color', value: 'Red' },
    ];

    render(<AttributeBox entries={entries} />);

    expect(screen.getByText('Size')).toBeTruthy();
    expect(screen.getByText('M')).toBeTruthy();
    expect(screen.getByText('Color')).toBeTruthy();
    expect(screen.getByText('Red')).toBeTruthy();
  });

  it('renders icons when provided', () => {
    const entries = [{ label: 'Test', value: 'Value', icon: MockIcon }];

    render(<AttributeBox entries={entries} />);

    expect(screen.getByTestId('mock-icon')).toBeTruthy();
  });

  it('matches snapshot', () => {
    const entries = [{ label: 'Test', value: 'Value' }];

    const tree = render(<AttributeBox entries={entries} />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

