import { useState, type FormEvent } from 'react';
import { createRequest } from '../../api/requests';
import type { CreateRequestDto } from '../../types';
import './RequestForm.css';

interface RequestFormProps {
  onSubmitted: () => void;
}

const PRIORITIES: Array<{ value: CreateRequestDto['priority']; label: string }> = [
  { value: 'low', label: 'Низкий' },
  { value: 'medium', label: 'Средний' },
  { value: 'high', label: 'Высокий' },
  { value: 'critical', label: 'Критический' },
];

export default function RequestForm({ onSubmitted }: RequestFormProps): React.JSX.Element {
  const [equipmentName, setEquipmentName] = useState('');
  const [equipmentType, setEquipmentType] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<CreateRequestDto['priority']>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setError(null);

    if (!equipmentName.trim()) {
      setError('Введите название оборудования');
      return;
    }

    if (!equipmentType.trim()) {
      setError('Введите тип оборудования');
      return;
    }

    if (!description.trim()) {
      setError('Введите описание проблемы');
      return;
    }

    setIsSubmitting(true);

    const dto: CreateRequestDto = {
      equipmentName,
      equipmentType,
      description,
      priority,
    };

    try {
      await createRequest(dto);
      setEquipmentName('');
      setEquipmentType('');
      setDescription('');
      setPriority('medium');
      onSubmitted();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Неизвестная ошибка';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="request-form" onSubmit={handleSubmit}>
      <h2>Новая заявка</h2>

      <div className="form-group">
        <label htmlFor="equipmentName">Название оборудования</label>
        <input
          id="equipmentName"
          type="text"
          value={equipmentName}
          onChange={(e) => setEquipmentName(e.target.value)}
          placeholder="Например: Станок ЧПУ"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="equipmentType">Тип оборудования</label>
        <input
          id="equipmentType"
          type="text"
          value={equipmentType}
          onChange={(e) => setEquipmentType(e.target.value)}
          placeholder="Например: Токарный"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Описание проблемы</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Опишите, что случилось"
          rows={3}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="priority">Приоритет</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as CreateRequestDto['priority'])}
        >
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="form-error">{error}</div>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Отправка...' : 'Создать заявку'}
      </button>
    </form>
  );
}
