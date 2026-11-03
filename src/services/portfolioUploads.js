import { websiteApi } from '@/api/websiteApi';
import { createPortfolioUploadQueue } from './portfolioUploadQueue';

export const portfolioUploads = createPortfolioUploadQueue((id, entry) =>
  websiteApi.portfolio.addGallery(id, [entry]),
);
