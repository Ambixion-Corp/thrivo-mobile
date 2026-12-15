import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchApi } from '../../../lib/apiClient';
import { API_ROUTES } from '../../../config/api';

export interface StartupFeedItem {
  id: string;
  name: string;
  handle: string;
  description: string;
  videoUrl: string;
  likes: number;
  comments: number;
  founderAvatar: string;
}

const mockFeedData: StartupFeedItem[] = [
  {
    id: '1',
    name: 'Aether AI',
    handle: '@aether_ai',
    description: 'Autonomous edge inference engines reducing LLM cloud compute costs by 74%. Raising $3.5M Seed.',
    videoUrl: 'https://images.unsplash.com/photo-1541888079634-9134a652e008?auto=format&fit=crop&w=800&q=80',
    likes: 1240,
    comments: 89,
    founderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    name: 'Kinetix Bio',
    handle: '@kinetix_bio',
    description: 'Programmable lipid nanoparticles for targeted mRNA therapeutics. Backed by top biotech angels.',
    videoUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    likes: 850,
    comments: 42,
    founderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  },
];

export const useFeedQuery = () => {
  return useInfiniteQuery({
    queryKey: ['feed'],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }): Promise<{ items: StartupFeedItem[]; nextCursor?: number }> => {
      try {
        const response = await fetchApi(`/discovery/startups?page=${pageParam}&limit=10`);
        const items: StartupFeedItem[] = (response.data || []).map((startup: any) => ({
          id: startup.id,
          name: startup.company_name || 'Unnamed',
          handle: `@${startup.company_name?.replace(/\s+/g, '').toLowerCase() || 'startup'}`,
          description: startup.startup_description || 'We are building the future.',
          videoUrl:
            startup.pitch_video_url ||
            'https://images.unsplash.com/photo-1541888079634-9134a652e008?auto=format&fit=crop&w=800&q=80',
          likes: Math.floor(Math.random() * 1000),
          comments: Math.floor(Math.random() * 100),
          founderAvatar: startup.logo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        }));

        return {
          items: items.length > 0 ? items : mockFeedData,
          nextCursor:
            response.meta && pageParam < response.meta.totalPages ? pageParam + 1 : undefined,
        };
      } catch {
        try {
          const fallbackResponse = await fetch(API_ROUTES.feed);
          if (fallbackResponse.ok) {
            const fallbackItems: StartupFeedItem[] = await fallbackResponse.json();
            return {
              items: fallbackItems.length > 0 ? fallbackItems : mockFeedData,
              nextCursor: undefined,
            };
          }
        } catch {
          // Ignore and return mockFeedData
        }
        return {
          items: mockFeedData,
          nextCursor: undefined,
        };
      }
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
};
