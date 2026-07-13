import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { TIPO_LABEL, type PostTipo } from '../../types/carousel';

interface Props {
  onGenerate: (tema: string, tipo: PostTipo) => void;
}

export default function GeradorForm({ onGenerate }: Props) {
  const [tema, setTema] = useState('');
  const [tipo, setTipo] = useState<PostTipo>('educativo');

  const submit = () => {
    if (!tema.trim()) return;
    onGenerate(tema.trim(), tipo);
  };

  return (
    <div className="bg-dark-800 border border-dark-border rounded-sm p-6 space-y-4">
      <div>
        <p className="label-caps text-accent mb-1">Passo 1</p>
        <h3 className="font-display text-xl">Descreva o tema do carrossel</h3>
        <p className="text-xs text-dark-text-mute mt-1.5">
          Uma frase é suficiente. Quanto mais específico, melhor.
        </p>
      </div>

      <Input
        label="Tema"
        value={tema}
        onChange={(e) => setTema(e.target.value)}
        placeholder='Ex: "diferença entre projeto arquitetônico e design de interiores"'
      />

      <Select label="Tipo de post" value={tipo} onChange={(e) => setTipo(e.target.value as PostTipo)}>
        {(Object.keys(TIPO_LABEL) as PostTipo[]).map((t) => (
          <option key={t} value={t}>
            {TIPO_LABEL[t]}
          </option>
        ))}
      </Select>

      <div className="flex justify-end pt-2">
        <Button variant="accent" onClick={submit} disabled={!tema.trim()}>
          <Wand2 size={13} /> Gerar prompt
        </Button>
      </div>
    </div>
  );
}
