import { useQuery } from '@tanstack/react-query';
import { fetchApi } from '../../../lib/apiClient';

export interface InvestorProfileData {
  id: string;
  name: string;
  handle: string;
  bio: string;
  avatarUrl: string;
  coverUrl: string;
  fundsDeployed: string;
  focus: string;
}

export const useInvestorQuery = (id: string) => {
  return useQuery({
    queryKey: ['investor', id],
    queryFn: async (): Promise<InvestorProfileData> => {
      try {
        const backendData = await fetchApi(`/profiles/investor/${id}`);
        return {
          id: backendData.id,
          name: 'Investor', // Needs join for real name
          handle: `@investor_${id.substring(0, 4)}`,
          bio: backendData.investment_thesis || 'Backing the next generation of deep tech founders.',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
          coverUrl: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=800&q=80',
          fundsDeployed: `$${backendData.check_size_max || 5}M`,
          focus: backendData.preferred_stages?.[0] || 'Seed',
        };
      } catch (e) {
        // Fallback for MVP if backend is missing
        return {
          id,
          name: 'Naval Ravikant',
          handle: '@naval',
          bio: 'Angel investor in Uber, Twitter, Yammer, and many others. Co-author of Venture Hacks.',
          avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
          coverUrl: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=800&q=80',
          fundsDeployed: '$100M+',
          focus: 'Seed / Series A',
        };
      }
    }
  });
};
