import { IconMessageCircle, IconSearch } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { cn } from '@/lib/cn';
import { blogCategoryLabels, demoStore, type BlogCategory, type BlogPost } from './simulatorData';
import type { SimulatorState } from './useSimulator';

const thumbTone: Record<BlogCategory, string> = {
  inspiration: 'from-[#FBF0C8] to-[#F2CA38]/60',
  guides: 'from-[#DCEBFA] to-[#2B88D8]/45',
  news: 'from-[#DDF3DD] to-[#5AC15A]/50',
};

function PostRow({ post, compact }: { post: BlogPost; compact: boolean }) {
  return (
    <motion.li
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden"
    >
      <div
        className={cn(
          'flex items-center gap-4 rounded-2xl transition-colors duration-700',
          compact ? 'p-2.5' : 'p-3',
          post.fresh ? 'bg-brand-blue/[0.07] shadow-[0_0_0_1px_rgb(43_136_216/0.18)]' : 'bg-transparent',
        )}
      >
        <div
          className={cn(
            'shrink-0 rounded-xl bg-linear-to-br',
            compact ? 'h-16 w-20' : 'h-[74px] w-28',
            thumbTone[post.category],
          )}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[12px]">
            <span className="font-semibold text-brand-blue-deep">{blogCategoryLabels[post.category]}</span>
            <span className="text-ink/35">·</span>
            <span className="text-ink/45">{post.publishedLabel}</span>
            {post.fresh ? (
              <span className="rounded-full bg-brand-blue px-2 py-0.5 text-[11px] font-semibold text-white">חדש</span>
            ) : null}
          </div>
          <p
            className={cn(
              'mt-1 font-display font-semibold leading-snug text-ink',
              compact ? 'line-clamp-2 text-[15px]' : 'truncate text-[17px]',
            )}
          >
            {post.title}
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export function BlogPreview({ state, variant }: { state: SimulatorState; variant: 'desktop' | 'mobile' }) {
  const compact = variant === 'mobile';
  return (
    <div className="flex h-full flex-col bg-white" dir="rtl">
      <nav className={cn('flex items-center justify-between border-b border-ink/[0.06]', compact ? 'px-5 pt-1 pb-3' : 'px-9 py-4')}>
        <span className="flex items-baseline gap-1.5">
          <span lang="en" className={cn('font-brand font-extrabold tracking-[-0.03em] text-ink', compact ? 'text-[19px]' : 'text-[22px]')}>
            {demoStore.name}
          </span>
          <span className="text-[14px] font-medium text-ink/45">היומן</span>
        </span>
        {compact ? (
          <IconSearch className="size-5 text-ink/60" stroke={1.5} />
        ) : (
          <ul className="flex items-center gap-6 text-[14px] text-ink/55">
            {Object.values(blogCategoryLabels).map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        )}
      </nav>

      <header className={compact ? 'px-5 pt-5' : 'px-9 pt-7'}>
        <h4 className={cn('font-display font-semibold tracking-[-0.02em] text-ink', compact ? 'text-[24px]' : 'text-[30px]')}>
          סיפורים על אור ועיצוב
        </h4>
        <p className="mt-1 text-[14px] text-ink/50">רעיונות, מדריכים וחדשות מהסטודיו של Lumen.</p>
        <p className="mt-3 flex items-center gap-3 text-[12.5px] text-ink/45">
          <span>
            <AnimatedNumber value={state.viewsToday} className="font-semibold text-ink/65" /> קריאות היום
          </span>
          <span className="flex items-center gap-1">
            <IconMessageCircle className="size-3.5" stroke={1.5} />
            <AnimatedNumber value={state.comments} className="font-semibold text-ink/65" /> תגובות
          </span>
        </p>
      </header>

      <ul className={cn('flex flex-col gap-1.5', compact ? 'px-3 pt-4' : 'px-6 pt-5')}>
        <AnimatePresence initial={false}>
          {state.posts.map((post) => (
            <PostRow key={post.id} post={post} compact={compact} />
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
