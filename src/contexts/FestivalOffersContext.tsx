import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  FESTIVAL_OFFERS,
  getActiveFestivalOfferFromList,
  type FestivalOffer,
  type FestivalPlacement,
} from '@/src/data/festivalOffersConfig';
import {
  fetchPublicFestivals,
  mapApiFestivalToOffer,
} from '@/src/lib/festivalsApi';

export type FestivalOffersSource = 'fallback' | 'api';

interface FestivalOffersContextValue {
  offers: FestivalOffer[];
  source: FestivalOffersSource;
  loading: boolean;
  refresh: () => Promise<void>;
  getActiveOffer: (placement?: FestivalPlacement) => FestivalOffer | null;
}

const FestivalOffersContext = createContext<FestivalOffersContextValue>({
  offers: FESTIVAL_OFFERS,
  source: 'fallback',
  loading: false,
  refresh: async () => {},
  getActiveOffer: (placement) =>
    getActiveFestivalOfferFromList(FESTIVAL_OFFERS, placement),
});

export function FestivalOffersProvider({ children }: { children: ReactNode }) {
  // Start with static fallback so banners render smoothly with zero CLS if API is offline.
  const [offers, setOffers] = useState<FestivalOffer[]>(FESTIVAL_OFFERS);
  const [source, setSource] = useState<FestivalOffersSource>('fallback');
  const [loading, setLoading] = useState<boolean>(true);

  const loadFromApi = useCallback(async (signal?: AbortSignal) => {
    try {
      const apiRows = await fetchPublicFestivals(signal);
      if (signal?.aborted) return;
      // When API responds successfully, trust DB state (including empty list when unpublished).
      setOffers(apiRows.map(mapApiFestivalToOffer));
      setSource('api');
    } catch {
      if (signal?.aborted) return;
      // API/DB error or offline environment: keep static fallback cleanly.
      setOffers(FESTIVAL_OFFERS);
      setSource('fallback');
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadFromApi(controller.signal);
    return () => controller.abort();
  }, [loadFromApi]);

  const refresh = useCallback(async () => {
    setLoading(true);
    await loadFromApi();
  }, [loadFromApi]);

  const getActiveOffer = useCallback(
    (placement?: FestivalPlacement) =>
      getActiveFestivalOfferFromList(offers, placement),
    [offers]
  );

  const value = useMemo<FestivalOffersContextValue>(
    () => ({ offers, source, loading, refresh, getActiveOffer }),
    [offers, source, loading, refresh, getActiveOffer]
  );

  return (
    <FestivalOffersContext.Provider value={value}>
      {children}
    </FestivalOffersContext.Provider>
  );
}

export function useFestivalOffers(): FestivalOffersContextValue {
  return useContext(FestivalOffersContext);
}

export function useFestivalOffer(
  placement: FestivalPlacement
): FestivalOffer | null {
  const { getActiveOffer } = useContext(FestivalOffersContext);
  return getActiveOffer(placement);
}
