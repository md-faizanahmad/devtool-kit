import type { ThemeColors } from '../color-studio.types';
import ColorPickerField from './ColorPickerField';

interface ColorSettingsProps {
  colors: ThemeColors;
  onColorChange: (key: keyof ThemeColors, value: string) => void;
}

const COLOR_GROUPS: {
  title: string;
  description: string;
  fields: {
    key: keyof ThemeColors;
    label: string;
  }[];
}[] = [
  {
    title: 'Brand Colors',
    description: 'Define your primary and secondary brand colors.',
    fields: [
      { key: 'primary', label: 'Primary Color' },
      { key: 'secondary', label: 'Secondary Color' },
    ],
  },
  {
    title: 'Background Colors',
    description: 'Set the main page and component backgrounds.',
    fields: [
      { key: 'background', label: 'Main Background' },
      { key: 'surface', label: 'Surface / Card Background' },
    ],
  },
  {
    title: 'Text & Borders',
    description: 'Control text hierarchy and component borders.',
    fields: [
      { key: 'text', label: 'Main Text' },
      { key: 'mutedText', label: 'Muted Text' },
      { key: 'border', label: 'Border Color' },
    ],
  },
  {
    title: 'Status Colors',
    description: 'Colors for feedback and status messages.',
    fields: [
      { key: 'success', label: 'Success' },
      { key: 'warning', label: 'Warning' },
      { key: 'danger', label: 'Danger / Error' },
    ],
  },
];

export default function ColorSettings({
  colors,
  onColorChange,
}: ColorSettingsProps) {
  return (
    <div className="space-y-6">
      {COLOR_GROUPS.map((group) => (
        <section
          key={group.title}
          className="space-y-4 rounded-xl border border-border p-4"
        >
          <div>
            <h3 className="font-semibold text-text">{group.title}</h3>
            <p className="mt-1 text-sm text-text-secondary">
              {group.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {group.fields.map((field) => (
              <ColorPickerField
                key={field.key}
                label={field.label}
                value={colors[field.key]}
                onChange={(value) => onColorChange(field.key, value)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
