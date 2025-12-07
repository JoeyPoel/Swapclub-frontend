import AttributeBox from '@/src/components/AttributeBox';
import Description from '@/src/components/Description';
import GradingInformation from '@/src/components/GradingInformation';
import { render, screen } from '@testing-library/react-native';
import React from 'react';
import { Text } from 'react-native';
import ItemInformation from '../src/components/ItemInformation';

const MockIcon = ({ size, color }: { size: number; color: string }) => {
  return <Text testID="mock-icon">{`icon-${size}-${color}`}</Text>;
};

// SOLID Principle: Single Responsibility Principle (SRP)
// Separate data creation from test logic. These helper functions handle the "responsibility" of creating test data.
const createItemInfoEntries = () => [
  { label: 'License Plate', value: 'AB-123', icon: MockIcon },
  { label: 'Address', value: '123 Main St' },
];

const createGradingEntries = () => [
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

const createAttributeEntries = () => [
  { label: 'Size', value: 'M' },
  { label: 'Color', value: 'Red' },
];

describe('ItemInformation Component', () => {
  // SOLID Principle: Open/Closed Principle (OCP)
  // The component is open for extension (we can pass different props) but closed for modification.
  // We test this by passing different sets of entries without changing the component itself.
  it('renders all entries with label and value', () => {
    const entries = createItemInfoEntries();

    render(<ItemInformation entries={entries} />);

    expect(screen.getByText('License Plate')).toBeTruthy();
    expect(screen.getByText('AB-123')).toBeTruthy();
    expect(screen.getByText('Address')).toBeTruthy();
    expect(screen.getByText('123 Main St')).toBeTruthy();
  });

  it('renders icons when provided', () => {
    // SOLID Principle: Liskov Substitution Principle (LSP)
    // We can substitute the real Icon component with a MockIcon specifically for testing purposes,
    // and the component should still function correctly (render the icon).

    // SOLID Principle: Dependency Inversion Principle (DIP)
    // The component "depends" on the icon being passed as a prop (abstraction/contract),
    // rather than importing a concrete Icon component internally.
    // This allows us to easily inject `MockIcon` from the test (High-level module) into the component (Low-level module).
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
    const entries = createGradingEntries();

    render(<GradingInformation entries={entries} />);

    // SOLID Principle: Single Responsibility Principle (SRP)
    // This test function has one reason to change: if the rendering logic of GradingInformation changes.
    // It is not responsible for data creation (handled by createGradingEntries).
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
    // SOLID Principle: Interface Segregation Principle (ISP)
    // The Description component only requires a simple `description` string prop.
    // It does not force the consumer (or this test) to provide a huge "Product" object just to render a description.
    // We segregate the interface to only what is needed.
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
    const entries = createAttributeEntries();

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

