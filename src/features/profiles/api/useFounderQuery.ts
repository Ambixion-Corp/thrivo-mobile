import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '../../../lib/apiClient';

export interface FounderProfileData {
  id: string;
  name: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  coverUrl: string;
  mrr: string;
  stage: string;
}

export const useFounderQuery = (id: string) => {
  return useQuery({
    queryKey: ['founder', id],
    queryFn: async (): Promise<FounderProfileData> => {
      try {
        const backendData = await fetchApi(`/profiles/founder/${id}`);
        return {
          id: backendData.id,
          name: 'Founder', // Needs join for real name
          handle: `@founder_${id.substring(0, 4)}`,
          bio: backendData.startup_description || 'Building the operating system for entrepreneurship. Ex-YC, 2x exited founder.',
          avatarUrl: backendData.logo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
          coverUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
          mrr: `$${backendData.funding_goal ? Number(backendData.funding_goal) * 10 : 45}k`,
          stage: backendData.stage || 'Seed',
        };
      } catch (e) {
        // Fallback for MVP if backend is missing
        return {
          id,
          name: 'Dev Tribhuwan',
          handle: '@dev_founder',
          bio: 'Building the operating system for entrepreneurship. Ex-YC, 2x exited founder. Currently obsessed with fixing the startup ecosystem at Unify.',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
          coverUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
          mrr: '$45k',
          stage: 'Seed',
        };
      }
    }
  });
};
