export type MediaConfig = {
  hero: {
    background: string;
    video?: string;
    poster?: string;
  };
  productVariants: {
    ritual4L: string;
    pro6L: string;
    master10L: string;
  };
  diyShowcase: string;
  socialProofCard: string;
  capacity: {
    "4L": string;
    "6L": string;
    "10L": string;
  };
  productGallery: string[];
  collections: {
    starter: string;
    cleanBeauty: string;
    master: string;
  };
  story: {
    muse: string;
    lab: string;
    founderAvatar: string;
    expertAvatar: string;
  };
  experts: {
    doctor: string;
  };
  creatorAvatars: string[];
  socialProofAvatars: string[];
  socialProofCards: string[];
  galleryGrid: string[];
};

export type MediaConfigOverrides = Partial<{
  hero: Partial<MediaConfig["hero"]>;
  productVariants: Partial<MediaConfig["productVariants"]>;
  diyShowcase: MediaConfig["diyShowcase"];
  socialProofCard: MediaConfig["socialProofCard"];
  capacity: Partial<MediaConfig["capacity"]>;
  productGallery: MediaConfig["productGallery"];
  collections: Partial<MediaConfig["collections"]>;
  story: Partial<MediaConfig["story"]>;
  experts: Partial<MediaConfig["experts"]>;
  creatorAvatars: MediaConfig["creatorAvatars"];
  socialProofAvatars: MediaConfig["socialProofAvatars"];
  socialProofCards: MediaConfig["socialProofCards"];
  galleryGrid: MediaConfig["galleryGrid"];
}>;

export const defaultMediaConfig: MediaConfig = {
  hero: {
    background: "https://placehold.co/1600x900?text=Hero+Background",
  },
  productVariants: {
    ritual4L: "https://placehold.co/900x1100?text=4L+Variant",
    pro6L: "https://placehold.co/900x1100?text=6L+Variant",
    master10L: "https://placehold.co/900x1100?text=10L+Variant",
  },
  diyShowcase: "https://placehold.co/1200x900?text=DIY+Showcase",
  socialProofCard: "https://placehold.co/900x600?text=UGC+Card",
  capacity: {
    "4L": "https://placehold.co/1000x800?text=4L+Capacity",
    "6L": "https://placehold.co/1000x800?text=6L+Capacity",
    "10L": "https://placehold.co/1000x800?text=10L+Capacity",
  },
  productGallery: [
    "https://placehold.co/1200x1200?text=Gallery+1",
    "https://placehold.co/1200x1200?text=Gallery+2",
    "https://placehold.co/1200x1200?text=Gallery+3",
    "https://placehold.co/1200x1200?text=Gallery+4",
  ],
  collections: {
    starter: "https://placehold.co/1000x1200?text=Starter",
    cleanBeauty: "https://placehold.co/1000x1200?text=Clean+Beauty",
    master: "https://placehold.co/1000x1200?text=Master",
  },
  story: {
    muse: "https://placehold.co/1200x1300?text=Muse",
    lab: "https://placehold.co/800x1300?text=Lab",
    founderAvatar: "https://placehold.co/300x300?text=Founder",
    expertAvatar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=60",
  },
  experts: {
    doctor: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=500&q=60",
  },
  creatorAvatars: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=500&q=60",
  ],
  socialProofAvatars: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=60",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=60",
    "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=300&q=60",
    "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=60",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=300&q=60",
  ],
  socialProofCards: [
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80",
  ],
  galleryGrid: [
    "https://placehold.co/1000x800?text=Gallery+1",
    "https://placehold.co/1000x800?text=Gallery+2",
    "https://placehold.co/1000x800?text=Gallery+3",
    "https://placehold.co/1000x800?text=Gallery+4",
    "https://placehold.co/1000x800?text=Gallery+5",
    "https://placehold.co/1000x800?text=Gallery+6",
  ],
};

export const mergeMediaConfig = (base: MediaConfig, overrides?: MediaConfigOverrides): MediaConfig => ({
  hero: {
    background: overrides?.hero?.background ?? base.hero.background,
    video: overrides?.hero?.video ?? base.hero.video,
    poster: overrides?.hero?.poster ?? base.hero.poster,
  },
  productVariants: {
    ritual4L: overrides?.productVariants?.ritual4L ?? base.productVariants.ritual4L,
    pro6L: overrides?.productVariants?.pro6L ?? base.productVariants.pro6L,
    master10L: overrides?.productVariants?.master10L ?? base.productVariants.master10L,
  },
  diyShowcase: typeof overrides?.diyShowcase === "string" ? overrides.diyShowcase : base.diyShowcase,
  socialProofCard: typeof overrides?.socialProofCard === "string" ? overrides.socialProofCard : base.socialProofCard,
  capacity: {
    "4L": overrides?.capacity?.["4L"] ?? base.capacity["4L"],
    "6L": overrides?.capacity?.["6L"] ?? base.capacity["6L"],
    "10L": overrides?.capacity?.["10L"] ?? base.capacity["10L"],
  },
  productGallery: Array.isArray(overrides?.productGallery) && overrides.productGallery.length > 0 ? overrides.productGallery : base.productGallery,
  collections: {
    starter: overrides?.collections?.starter ?? base.collections.starter,
    cleanBeauty: overrides?.collections?.cleanBeauty ?? base.collections.cleanBeauty,
    master: overrides?.collections?.master ?? base.collections.master,
  },
  story: {
    muse: overrides?.story?.muse ?? base.story.muse,
    lab: overrides?.story?.lab ?? base.story.lab,
    founderAvatar: overrides?.story?.founderAvatar ?? base.story.founderAvatar,
    expertAvatar: overrides?.story?.expertAvatar ?? base.story.expertAvatar,
  },
  experts: {
    doctor: overrides?.experts?.doctor ?? base.experts.doctor,
  },
  creatorAvatars:
    Array.isArray(overrides?.creatorAvatars) && overrides.creatorAvatars.length > 0
      ? overrides.creatorAvatars
      : base.creatorAvatars,
  socialProofAvatars:
    Array.isArray(overrides?.socialProofAvatars) && overrides.socialProofAvatars.length > 0
      ? overrides.socialProofAvatars
      : base.socialProofAvatars,
  socialProofCards:
    Array.isArray(overrides?.socialProofCards) && overrides.socialProofCards.length > 0
      ? overrides.socialProofCards
      : base.socialProofCards,
  galleryGrid: Array.isArray(overrides?.galleryGrid) && overrides.galleryGrid.length > 0 ? overrides.galleryGrid : base.galleryGrid,
});
