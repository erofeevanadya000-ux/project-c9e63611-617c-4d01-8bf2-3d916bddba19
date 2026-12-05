import { queryOptions } from '@tanstack/react-query';
import { getSiteContent, getAdminAccess } from './site-settings.functions';
export const siteContentQuery = queryOptions({ queryKey: ['site-content'], queryFn: () => getSiteContent(), staleTime: 30000 });
export const adminAccessQuery = queryOptions({ queryKey: ['admin-access'], queryFn: () => getAdminAccess() });
