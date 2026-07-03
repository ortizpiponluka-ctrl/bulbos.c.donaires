import { siteConfig } from "@/site.config";

export const commerceIntegrations = {
  shopify: { enabled: false, domain: siteConfig.integrations.shopifyDomain },
  mercadoPago: { enabled: false, publicKey: siteConfig.integrations.mercadoPagoPublicKey },
} as const;

export const analyticsIntegrations = {
  metaPixel: { enabled: false, pixelId: siteConfig.integrations.metaPixelId },
  googleAnalytics: { enabled: false, measurementId: siteConfig.integrations.googleAnalyticsId },
} as const;
