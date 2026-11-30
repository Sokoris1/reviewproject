import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import { ApiError, createReview, deleteReview, getReviews, updateReview } from '../../api/client';
import type { Review, ReviewInput } from '../../api/types';
import { useAuth } from '../../auth/AuthContext';
import { Modal } from '../ui/Modal';
import { useToast } from '../ui/ToastContext';
import { ReviewForm } from './ReviewForm';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const ReviewSkeleton = () => (
  <div className="grid gap-4" aria-hidden="true">
    {[0, 1, 2].map((item) => (
      <div key={item} className="rounded-2xl border border-slate-100 bg-white p-5">
        <div className="h-5 w-1/2 animate-pulse rounded bg-slate-100" />
        <div className="mt-3 h-3 w-1/4 animate-pulse rounded bg-slate-100" />
        <div className="mt-4 h-3 w-full animate-pulse rounded bg-slate-100" />
        <div className="mt-2 h-3 w-3/4 animate-pulse rounded bg-slate-100" />
      </div>
    ))}
  </div>
);

export const MusicReviews = () => {
  const { user, openAuthModal } = useAuth();
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadReviews = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      setReviews(await getReviews());
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Не удалось загрузить рецензии');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  const openCreateForm = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }

    setEditingReview(null);
    setIsFormOpen(true);
  };

  const openEditForm = (review: Review) => {
    setEditingReview(review);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    if (isSubmitting) return;
    setIsFormOpen(false);
    setEditingReview(null);
  };

  const handleSubmit = async (data: ReviewInput) => {
    setIsSubmitting(true);

    try {
      if (editingReview) {
        const updated = await updateReview(editingReview.id, data);
        setReviews((current) =>
          current.map((review) => (review.id === updated.id ? updated : review)),
        );
        showToast('Рецензия обновлена', 'success');
      } else {
        const created = await createReview(data);
        setReviews((current) => [created, ...current]);
        showToast('Рецензия опубликована', 'success');
      }

      setIsFormOpen(false);
      setEditingReview(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setIsFormOpen(false);
        setEditingReview(null);
        openAuthModal('login');
        showToast('Сессия истекла. Войдите снова.', 'info');
      } else {
        showToast(err instanceof ApiError ? err.message : 'Не удалось сохранить рецензию', 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!reviewToDelete) return;

    setIsDeleting(true);

    try {
      await deleteReview(reviewToDelete.id);
      setReviews((current) => current.filter((review) => review.id !== reviewToDelete.id));
      showToast('Рецензия удалена', 'success');
      setReviewToDelete(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setReviewToDelete(null);
        openAuthModal('login');
        showToast('Сессия истекла. Войдите снова.', 'info');
      } else {
        showToast(err instanceof ApiError ? err.message : 'Не удалось удалить рецензию', 'error');
      }
    } finally {
      setIsDeleting(false);
    }
  };

  const canManage = (review: Review) =>
    Boolean(user && (user.role === 'admin' || user.id === review.author.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[1.75rem] font-bold text-black">рецензии</h1>
          <p className="mt-1 font-comfortaa text-sm text-slate-500">
            {user ? 'Ваши мысли о музыке' : 'Войдите, чтобы публиковать свои рецензии'}
          </p>
        </div>
        <button
          onClick={openCreateForm}
          className="w-full rounded-xl bg-purple-600 px-5 py-2.5 font-medium text-white transition-all hover:bg-purple-500 active:scale-95 sm:w-auto"
        >
          Написать
        </button>
      </div>

      {isLoading && <ReviewSkeleton />}

      {!isLoading && error && (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center font-comfortaa">
          <p className="text-slate-800">{error}</p>
          <button
            onClick={() => void loadReviews()}
            className="mt-4 rounded-xl bg-[#8400FF] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#a442ff]"
          >
            Повторить
          </button>
        </div>
      )}

      {!isLoading && !error && reviews.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center font-comfortaa">
          <p className="text-lg font-bold text-slate-800">Пока нет рецензий</p>
          <p className="mt-2 text-sm text-slate-500">
            Станьте первым, кто расскажет о любимом альбоме.
          </p>
          <button
            onClick={openCreateForm}
            className="mt-5 rounded-xl bg-[#8400FF] px-5 py-2.5 font-medium text-white transition-colors hover:bg-[#a442ff]"
          >
            Написать рецензию
          </button>
        </div>
      )}

      {!isLoading && !error && reviews.length > 0 && (
        <div className="grid gap-4">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-colors hover:border-indigo-200"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words text-lg font-bold text-slate-900">
                    {review.artist} — {review.album}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    <span>{review.author.nickname}</span>
                    <span className="ml-2">{dateFormatter.format(new Date(review.createdAt))}</span>
                  </p>
                </div>

                {canManage(review) && (
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => openEditForm(review)}
                      aria-label="Редактировать рецензию"
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewToDelete(review)}
                      aria-label="Удалить рецензию"
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>

              <p className="mt-3 break-words text-sm leading-relaxed text-slate-600">
                {review.title}
              </p>
            </article>
          ))}
        </div>
      )}

      <AnimatePresence>
        {isFormOpen && (
          <ReviewForm
            initialReview={editingReview}
            onSubmit={handleSubmit}
            onClose={closeForm}
            isSubmitting={isSubmitting}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {reviewToDelete && (
          <Modal
            isOpen={Boolean(reviewToDelete)}
            onClose={() => {
              if (!isDeleting) setReviewToDelete(null);
            }}
          >
            <div className="rounded-3xl bg-white p-6 font-comfortaa sm:p-8">
              <h2 className="text-xl font-bold text-slate-800">Удалить рецензию?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                «{reviewToDelete.artist} — {reviewToDelete.album}» исчезнет из списка. Это действие
                нельзя отменить.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setReviewToDelete(null)}
                  disabled={isDeleting}
                  className="flex-1 py-3 font-medium text-slate-500 transition-colors hover:text-slate-700 disabled:opacity-60"
                >
                  Отмена
                </button>
                <button
                  type="button"
                  onClick={() => void confirmDelete()}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl bg-red-600 py-3 font-bold text-white transition-colors hover:bg-red-500 disabled:bg-red-300"
                >
                  {isDeleting ? 'Удаляем...' : 'Удалить'}
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};
