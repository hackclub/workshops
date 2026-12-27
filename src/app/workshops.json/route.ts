import { apiJson } from '../../lib/api';
import { workshopSections } from '../../lib/workshops';

export const dynamic = 'force-static';
export const GET = async () => apiJson(await workshopSections());
