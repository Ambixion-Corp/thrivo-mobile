import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '../../../lib/apiClient';

export interface CreatorProfileData {
  id: string;
  name: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  coverUrl: string;
  reach: string;
  platform: string;
}

export const useCreatorQuery = (id: string) => {
  return useQuery({
    queryKey: ['creator', id],
    queryFn: async (): Promise<CreatorProfileData> => {
      try {
        const backendData = await fetchApi(`/profiles/creator/${id}`);
        return {
          id: backendData.id,
          name: 'Creator', // Needs join for real name
          handle: `@creator_${id.substring(0, 4)}`,
          bio: backendData.bio || 'Creating tech content.',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
          coverUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
          reach: `${backendData.audience_size || 50000}`,
          platform: backendData.primary_platform || 'YouTube',
        };
      } catch (e) {
        // Fallback for MVP if backend is missing
        return {
          id,
          name: 'Justine Ezarik',
          handle: '@ijustine',
          bio: 'Tech & Lifestyle Creator',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
          coverUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
          reach: '7M',
          platform: 'YouTube / Instagram',
        };
      }
    }
  });
};
