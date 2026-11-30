import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import type { Review, ReviewInput } from '../../api/types';
import { Modal } from '../ui/Modal';

interface Props {
  initialReview: Review | null;
  onSubmit: (data: ReviewInput) => Promise<void>;
  onClose: () => void;
  isSubmitting: boolean;
}

export const ReviewForm = ({ initialReview, onSubmit, onClose, isSubmitting }: Props) => {
  const [artist, setArtist] = useState(initialReview?.artist ?? '');
  const [album, setAlbum] = useState(initialReview?.album ?? '');
  const [title, setTitle] = useState(initialReview?.title ?? '');

  const isEditing = Boolean(initialReview);
  const canSubmit = Boolean(artist.trim() && album.trim() && title.trim()) && !isSubmitting;

  return (
    <Modal isOpen onClose={onClose}>
      <form
        className="rounded-3xl bg-white p-6 font-comfortaa sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (canSubmit) {
            void onSubmit({ artist: artist.trim(), album: album.trim(), title: title.trim() });
          }
        }}
      >
        <h2 className="text-xl font-bold text-slate-800">
          {isEditing ? 'Редактировать рецензию' : 'Новая рецензия'}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {isEditing
            ? 'Обновите текст и сохраните изменения.'
            : 'Расскажите, что зацепило в этом альбоме.'}
        </p>

        <div className="mt-6 space-y-4">
          <input
            autoFocus
            aria-label="Исполнитель"
            className="w-full rounded-xl border-none bg-slate-50 px-4 py-3 ring-1 ring-slate-200 outline-none transition-all focus:ring-1 focus:ring-purple-600"
            placeholder="Исполнитель"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            maxLength={120}
            disabled={isSubmitting}
            required
          />
          <input
            aria-label="Альбом"
            className="w-full rounded-xl border-none bg-slate-50 px-4 py-3 ring-1 ring-slate-200 outline-none transition-all focus:ring-1 focus:ring-purple-600"
            placeholder="Альбом"
            value={album}
            onChange={(e) => setAlbum(e.target.value)}
            maxLength={120}
            disabled={isSubmitting}
            required
          />
          <textarea
            aria-label="Текст рецензии"
            rows={4}
            className="w-full resize-none rounded-xl border-none bg-slate-50 px-4 py-3 ring-1 ring-slate-200 outline-none transition-all focus:ring-1 focus:ring-purple-600"
            placeholder="Напишите вашу рецензию"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={2000}
            disabled={isSubmitting}
            required
          />
        </div>

        <div className="mt-8 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1 py-3 font-medium text-slate-500 transition-colors hover:text-slate-700 disabled:opacity-60"
          >
            Отмена
          </button>
          <button
            type="submit"
            disabled={!canSubmit}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 font-bold text-white transition-all hover:bg-purple-500 disabled:bg-purple-300"
          >
            {isSubmitting && <Loader2 size={18} className="animate-spin" />}
            {isSubmitting ? 'Сохраняем...' : isEditing ? 'Сохранить' : 'Опубликовать'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
