// These types will be available after running: npx prisma generate
export type MembershipStatus = 'FREE' | 'PAID' | 'EXPIRED';
export type ProjectCategory = 'WEB_APP' | 'MOBILE_APP';
export type PurchaseStatus = 'PENDING' | 'COMPLETED' | 'FAILED';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  membershipStatus: MembershipStatus;
  membershipExpiry?: Date | null;
}

export interface ProjectWithDeveloper {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  price: number;
  codeFilesUrl?: string | null;
  imagesUrls: string[];
  specifications?: any;
  isActive: boolean;
  developer: {
    id: string;
    name?: string | null;
    email: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface UploadProjectData {
  title: string;
  description: string;
  category: ProjectCategory;
  price: number;
  specifications?: any;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  duration: number; // in days
  description: string;
}
