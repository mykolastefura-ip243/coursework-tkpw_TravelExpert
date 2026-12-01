import { mockRequestService, triggerNextFail } from './mockRequestService';
import { apiRequestService } from './apiRequestService';

const useApi = process.env.REACT_APP_USE_API === 'true';

export const requestService = useApi ? apiRequestService : mockRequestService;
export { triggerNextFail };