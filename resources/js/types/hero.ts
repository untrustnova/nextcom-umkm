export type Locale = 'id' | 'en';

export type HeroSettingData = {
    imageUrl: string;
    altId: string | null;
    altEn: string | null;
    isCustom: boolean;
    updatedAt: string | null;
    updatedByName: string | null;
};
