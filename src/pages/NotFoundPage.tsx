import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const NotFoundPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-5 pt-28 pb-20 text-center">
      <p className="text-xs font-medium text-[#D9541E]">Error 404</p>
      <h1 className="mt-3 text-5xl sm:text-7xl font-medium tracking-tight text-white">
        Page out of season
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base text-[#9A9A9F]">
        The silhouette or story you are looking for has moved or no longer exists in our current archive.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0B0B0C] hover:bg-[#D9541E] hover:text-white transition-colors cursor-pointer"
        >
          <span>Return Home</span>
          <ArrowRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/shop')}
          className="rounded-full border border-white/18 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          Explore Shop
        </button>
      </div>
    </div>
  );
};
