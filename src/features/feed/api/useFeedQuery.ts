import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchApi } from '../../../lib/apiClient';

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
    name: 'Founder',
    handle: '@Founder0',
    description: 'Building the future of sustainable architecture. We use AI to optimize material usage, cutting waste by 30%.',
    videoUrl: 'https://images.unsplash.com/photo-1541888079634-9134a652e008?auto=format&fit=crop&w=800&q=80',
    likes: 1174,
    comments: 39,
    founderAvatar: 'https://i.pravatar.cc/150?img=11',
  },
  {
    id: '2',
    name: 'Sarah',
    handle: '@SarahTech',
    description: 'Revolutionizing remote work with our new virtual collaboration platform. Say goodbye to zoom fatigue.',
    videoUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
    likes: 892,
    comments: 12,
    founderAvatar: 'https://i.pravatar.cc/150?img=5',
  }
];

export const useFeedQuery = () => {
  return useInfiniteQuery({
    queryKey: ['feed'],
    initialPageParam: 1,
    queryFn: async ({ pageParam = 1 }): Promise<{ items: StartupFeedItem[], nextCursor?: number }> => {
      try {
        const response = await fetchApi(`/discovery/startups?page=${pageParam}&limit=10`);
        const items = response.data.map((startup: any) => ({
          id: startup.id,
          name: startup.company_name || 'Unnamed',
          handle: `@${startup.company_name?.replace(/\s+/g, '').toLowerCase() || 'startup'}`,
          description: startup.startup_description || 'We are building the future.',
          videoUrl: startup.pitch_video_url || 'https://images.unsplash.com/photo-1541888079634-9134a652e008?auto=format&fit=crop&w=800&q=80',
          likes: Math.floor(Math.random() * 1000), // Mocked for now
          comments: Math.floor(Math.random() * 100), // Mocked for now
          founderAvatar: startup.logo_url || 'https://i.pravatar.cc/150?img=11',
        }));
        
        return {
          items: items.length > 0 ? items : mockFeedData,
          nextCursor: pageParam < response.meta.totalPages ? pageParam + 1 : undefined,
        };
      } catch (e) {
        return {
          items: mockFeedData,
          nextCursor: undefined,
        };
      }
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });
};
