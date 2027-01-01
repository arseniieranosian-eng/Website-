// Blog articles built as dedicated pages (own layout, not Markdown). Listed on the blog index and in its sitemap entry.
import type { Lang, PageKey } from '../i18n/routes';
import { META } from '../i18n/meta';
import { POST_INDEXING_CS, POST_INDEXING_PUBLISHED } from './post-indexing-cs';
import { POST_NOT_SHOWN_CS, POST_NOT_SHOWN_PUBLISHED } from './post-not-shown-cs';
import { POST_SEO_AUDIT_CS, POST_SEO_AUDIT_PUBLISHED } from './post-seo-audit-cs';
import { POST_DUPLICATES_CS, POST_DUPLICATES_PUBLISHED } from './post-duplicates-cs';
import { POST_REDESIGN_CS, POST_REDESIGN_PUBLISHED } from './post-redesign-cs';
import { POST_ADS_CS, POST_ADS_PUBLISHED } from './post-ads-cs';
import { POST_REDIRECTS_CS, POST_REDIRECTS_PUBLISHED } from './post-redirects-cs';
import { POST_NEWSITE_CS, POST_NEWSITE_PUBLISHED } from './post-newsite-cs';
import { POST_CHOOSE_CS, POST_CHOOSE_PUBLISHED } from './post-choose-cs';
import { POST_NOLEADS_CS, POST_NOLEADS_PUBLISHED } from './post-noleads-cs';
import { POST_CLIENTS_CS, POST_CLIENTS_PUBLISHED } from './post-clients-cs';
import { POST_B2B_CS, POST_B2B_PUBLISHED } from './post-b2b-cs';
import { POST_PAIRS_CS, POST_PAIRS_PUBLISHED } from './post-pairs-cs';
import { POST_REALTY_CS, POST_REALTY_PUBLISHED } from './post-realty-cs';
import { POST_REALTY_NOLEADS_CS, POST_REALTY_NOLEADS_PUBLISHED } from './post-realty-noleads-cs';
import { POST_REALTY_SMALL_CS, POST_REALTY_SMALL_PUBLISHED } from './post-realty-small-cs';
import { POST_REALTY_LISTINGS_CS, POST_REALTY_LISTINGS_PUBLISHED } from './post-realty-listings-cs';
import { POST_ACCOUNTING_CHANNELS_CS, POST_ACCOUNTING_CHANNELS_PUBLISHED } from './post-accounting-channels-cs';
import { POST_ACCOUNTING_CHANNELS_RU, POST_ACCOUNTING_CHANNELS_RU_PUBLISHED } from './post-accounting-channels-ru';
import { POST_FINANCE_CHANNELS_RU, POST_FINANCE_CHANNELS_PUBLISHED } from './post-finance-channels-ru';
import { POST_SEO_PLAN_CS, POST_SEO_PLAN_PUBLISHED } from './post-seo-plan-cs';
import { POST_SELECT_SPECIALIST_CS, POST_SELECT_SPECIALIST_PUBLISHED } from './post-select-specialist-cs';
import { POST_REDESIGN_PLAN_CS, POST_REDESIGN_PLAN_PUBLISHED } from './post-redesign-plan-cs';
import { POST_CNC_CS, POST_CNC_PUBLISHED } from './post-cnc-obrabeni-cs';
import { POST_PROFILE_CS, POST_PROFILE_PUBLISHED } from './post-dental-profile-cs';
import { POST_MAPS_OBS_CS, POST_MAPS_OBS_PUBLISHED } from './post-dental-maps-obs-cs';
import { POST_MAPS_OBS_RU, POST_MAPS_OBS_RU_PUBLISHED } from './post-dental-maps-obs-ru';
import { POST_ONETIME_CS, POST_ONETIME_PUBLISHED } from './post-one-time-cs';
import { POST_WEBMAPS_CS, POST_WEBMAPS_PUBLISHED } from './post-dental-web-maps-cs';
import { POST_PROFMGMT_CS, POST_PROFMGMT_PUBLISHED } from './post-profile-mgmt-cs';
import { POST_DENTAL_BRNO_CS, POST_DENTAL_BRNO_PUBLISHED } from './post-dental-brno-obs-cs';
import { DRAFT_READY } from '../i18n/routes';
import { POST_PRIVATE_CLINICS_PRICE_DRAFT, POST_PRIVATE_CLINICS_PRICE_PUBLISHED } from './post-private-clinics-price-cs';
import { POST_PRIVATE_CLINICS_SERP_CS, POST_PRIVATE_CLINICS_SERP_DRAFT, POST_PRIVATE_CLINICS_SERP_PUBLISHED } from './post-private-clinics-serp-cs';
import { POST_ACCWEBMAPS_CS, POST_ACCWEBMAPS_PUBLISHED } from './post-acc-web-maps-cs';
import { POST_WEAK_SEO_DENTAL_CS, POST_WEAK_SEO_DENTAL_PUBLISHED } from './post-weak-seo-dental-cs';
import { POST_WEAK_SEO_DENTAL_RU, POST_WEAK_SEO_DENTAL_RU_PUBLISHED } from './post-weak-seo-dental-ru';
import { POST_WEAK_SEO_REALTY_CS, POST_WEAK_SEO_REALTY_PUBLISHED } from './post-weak-seo-realty-cs';
import { POST_WEAK_SEO_REALTY_RU, POST_WEAK_SEO_REALTY_RU_PUBLISHED } from './post-weak-seo-realty-ru';
import { POST_FAQ_DENTAL_CS, POST_FAQ_DENTAL_PUBLISHED } from './post-faq-dental-cs';
import { POST_FAQ_REALTY_CS, POST_FAQ_REALTY_PUBLISHED } from './post-faq-realty-cs';
import { POST_SERVICES_REALTY_CS, POST_SERVICES_REALTY_PUBLISHED } from './post-services-realty-cs';
import { POST_MAKLERI_REALTY_CS, POST_MAKLERI_REALTY_PUBLISHED } from './post-makleri-realty-cs';
import { POST_KOLIK_STOJI_GAMING_CS, POST_KOLIK_STOJI_GAMING_PUBLISHED } from './post-kolik-stoji-gaming-cs';
import { POST_KOLIK_STOJI_DENTAL_CS, POST_KOLIK_STOJI_DENTAL_PUBLISHED } from './post-kolik-stoji-dental-cs';
import { POST_SKOLKO_STOIT_DENTAL_RU, POST_SKOLKO_STOIT_DENTAL_PUBLISHED } from './post-skolko-stoit-dental-ru';
import { POST_KOLIK_STOJI_ELECTRONICS_CS, POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED } from './post-kolik-stoji-electronics-cs';
import { POST_KOLIK_STOJI_REALTY_CS, POST_KOLIK_STOJI_REALTY_PUBLISHED } from './post-kolik-stoji-realty-cs';
import { POST_ELECTRONICS_OBS_CS, POST_ELECTRONICS_OBS_PUBLISHED } from './post-electronics-obs-cs';
import { POST_TISK_ONLINE_CS, POST_TISK_ONLINE_PUBLISHED } from './post-tisk-online-cs';
import { POST_DENTAL_CHANNELS_CS, POST_DENTAL_CHANNELS_PUBLISHED } from './post-dental-channels-cs';
import { POST_WEAK_SEO_GAMING_CS, POST_WEAK_SEO_GAMING_PUBLISHED } from './post-weak-seo-gaming-cs';
import { POST_WEB_SOCIAL_GAMING_CS, POST_WEB_SOCIAL_GAMING_PUBLISHED } from './post-web-social-gaming-cs';
import { POST_DUP_ESHOP_CS, POST_DUP_ESHOP_PUBLISHED } from './post-dup-eshop-cs';
import { POST_WEB_PAGES_CS, POST_WEB_PAGES_PUBLISHED } from './post-web-pages-cs';
import { POST_WEAK_SEO_ACC_CS, POST_WEAK_SEO_ACC_PUBLISHED } from './post-weak-seo-accounting-cs';
import { POST_ACCOUNTING_TIME_CS, POST_ACCOUNTING_TIME_PUBLISHED } from './post-accounting-time-cs';
import { POST_ACCOUNTING_PAGES_CS, POST_ACCOUNTING_PAGES_PUBLISHED } from './post-accounting-pages-cs';
import { POST_ACCOUNTING_LOCAL_CS, POST_ACCOUNTING_LOCAL_PUBLISHED } from './post-accounting-local-cs';
import { POST_ACCOUNTING_SMALL_CS, POST_ACCOUNTING_SMALL_PUBLISHED } from './post-accounting-small-cs';
import { POST_ACCOUNTING_NOLEADS_CS, POST_ACCOUNTING_NOLEADS_PUBLISHED } from './post-accounting-noleads-cs';
import { POST_REALTY_LOCAL_CS, POST_REALTY_LOCAL_PUBLISHED } from './post-realty-local-cs';
import { POST_REALTY_DISTRICTS_CS, POST_REALTY_DISTRICTS_PUBLISHED } from './post-realty-districts-cs';
import { POST_REALTY_BRNO_DISTRICTS_CS, POST_REALTY_BRNO_DISTRICTS_PUBLISHED } from './post-realty-brno-districts-cs';
import { POST_REALTY_PRAGUE_DISTRICTS_CS, POST_REALTY_PRAGUE_DISTRICTS_PUBLISHED } from './post-realty-prague-districts-cs';
import { POST_WEAK_SEO_CS, POST_WEAK_SEO_PUBLISHED } from './post-weak-seo-cs';
import { POST_WEAK_SEO_RU, POST_WEAK_SEO_RU_PUBLISHED } from './post-weak-seo-ru';
import { POST_REALTY_PORTALS_CS, POST_REALTY_PORTALS_PUBLISHED } from './post-realty-portals-cs';
import { POST_LANGVERSIONS_EN, POST_LANGVERSIONS_EN_PUBLISHED } from './post-lang-versions-en';
import { POST_NOENQUIRIES_EN, POST_NOENQUIRIES_EN_PUBLISHED } from './post-no-enquiries-en';
import { POST_ACC_NOENQ_EN, POST_ACC_NOENQ_EN_PUBLISHED } from './post-acc-no-enquiries-en';
import { POST_SEO_NEBO_REKLAMA_CS, POST_SEO_NEBO_REKLAMA_DRAFT, POST_SEO_NEBO_REKLAMA_PUBLISHED } from './post-seo-nebo-reklama-cs';
import { POST_SKOLKO_STOIT_FITNESS_RU, POST_SKOLKO_STOIT_FITNESS_PUBLISHED } from './post-skolko-stoit-fitness-ru';
import { POST_DENTAL_SERP_EN, POST_DENTAL_SERP_EN_PUBLISHED } from './post-dental-serp-en';
import { POST_ACC_SERVICE_EN, POST_ACC_SERVICE_EN_PUBLISHED } from './post-acc-service-en';

export interface DedicatedPost { draft?: boolean; key: PageKey; lang: Lang; date: string; title: string; description: string; image?: { src: string; width: number; height: number; alt: string } }

const ALL: DedicatedPost[] = [
  { key: 'postAccountingChannels', lang: 'cs', date: POST_ACCOUNTING_CHANNELS_PUBLISHED, title: META.postAccountingChannels.cs.h1, description: META.postAccountingChannels.cs.description, image: POST_ACCOUNTING_CHANNELS_CS.cover },
  { key: 'postAccountingChannels', lang: 'ru', date: POST_ACCOUNTING_CHANNELS_RU_PUBLISHED, title: META.postAccountingChannels.ru.h1, description: META.postAccountingChannels.ru.description, image: POST_ACCOUNTING_CHANNELS_RU.cover },
  { key: 'postFinanceChannels', lang: 'ru', date: POST_FINANCE_CHANNELS_PUBLISHED, title: META.postFinanceChannels.ru.h1, description: META.postFinanceChannels.ru.description, image: POST_FINANCE_CHANNELS_RU.cover },
  { key: 'postSkolkoStoitFitness', lang: 'ru', date: POST_SKOLKO_STOIT_FITNESS_PUBLISHED, title: META.postSkolkoStoitFitness.ru.h1, description: META.postSkolkoStoitFitness.ru.description, image: POST_SKOLKO_STOIT_FITNESS_RU.cover },
  { key: 'postIndexing', lang: 'cs', date: POST_INDEXING_PUBLISHED, title: META.postIndexing.cs.h1, description: META.postIndexing.cs.description, image: POST_INDEXING_CS.cover },
  { key: 'postNotShown', lang: 'cs', date: POST_NOT_SHOWN_PUBLISHED, title: META.postNotShown.cs.h1, description: META.postNotShown.cs.description, image: POST_NOT_SHOWN_CS.cover },
  { key: 'postSeoAudit', lang: 'cs', date: POST_SEO_AUDIT_PUBLISHED, title: META.postSeoAudit.cs.h1, description: META.postSeoAudit.cs.description, image: POST_SEO_AUDIT_CS.cover },
  { key: 'postDuplicates', lang: 'cs', date: POST_DUPLICATES_PUBLISHED, title: META.postDuplicates.cs.h1, description: META.postDuplicates.cs.description, image: POST_DUPLICATES_CS.cover },
  { key: 'postRedesign', lang: 'cs', date: POST_REDESIGN_PUBLISHED, title: META.postRedesign.cs.h1, description: META.postRedesign.cs.description, image: POST_REDESIGN_CS.cover },
  { key: 'postAds', lang: 'cs', date: POST_ADS_PUBLISHED, title: META.postAds.cs.h1, description: META.postAds.cs.description, image: POST_ADS_CS.cover },
  // Published 05.12.2026; hidden from the index, the cards and the sitemap only while POST_SEO_NEBO_REKLAMA_DRAFT is true
  { key: 'postSeoNeboReklama', lang: 'cs', date: POST_SEO_NEBO_REKLAMA_PUBLISHED, draft: POST_SEO_NEBO_REKLAMA_DRAFT, title: META.postSeoNeboReklama.cs.h1, description: META.postSeoNeboReklama.cs.description, image: POST_SEO_NEBO_REKLAMA_CS.cover },
  { key: 'postRedirects', lang: 'cs', date: POST_REDIRECTS_PUBLISHED, title: META.postRedirects.cs.h1, description: META.postRedirects.cs.description, image: POST_REDIRECTS_CS.cover },
  { key: 'postNewSite', lang: 'cs', date: POST_NEWSITE_PUBLISHED, title: META.postNewSite.cs.h1, description: META.postNewSite.cs.description, image: POST_NEWSITE_CS.cover },
  { key: 'postChoose', lang: 'cs', date: POST_CHOOSE_PUBLISHED, title: META.postChoose.cs.h1, description: META.postChoose.cs.description, image: POST_CHOOSE_CS.cover },
  { key: 'postNoLeads', lang: 'cs', date: POST_NOLEADS_PUBLISHED, title: META.postNoLeads.cs.h1, description: META.postNoLeads.cs.description, image: POST_NOLEADS_CS.cover },
  { key: 'postClients', lang: 'cs', date: POST_CLIENTS_PUBLISHED, title: META.postClients.cs.h1, description: META.postClients.cs.description, image: POST_CLIENTS_CS.cover },
  { key: 'postSeoPlan', lang: 'cs', date: POST_SEO_PLAN_PUBLISHED, title: META.postSeoPlan.cs.h1, description: META.postSeoPlan.cs.description, image: POST_SEO_PLAN_CS.cover },
  { key: 'postSelectSpecialist', lang: 'cs', date: POST_SELECT_SPECIALIST_PUBLISHED, title: META.postSelectSpecialist.cs.h1, description: META.postSelectSpecialist.cs.description, image: POST_SELECT_SPECIALIST_CS.cover },
  { key: 'postRedesignPlan', lang: 'cs', date: POST_REDESIGN_PLAN_PUBLISHED, title: META.postRedesignPlan.cs.h1, description: META.postRedesignPlan.cs.description, image: POST_REDESIGN_PLAN_CS.cover },
  { key: 'postDentalWebMaps', lang: 'cs', date: POST_WEBMAPS_PUBLISHED, title: META.postDentalWebMaps.cs.h1, description: META.postDentalWebMaps.cs.description, image: POST_WEBMAPS_CS.cover },
  ...(DRAFT_READY.postDentalBrnoObs ? [{ key: 'postDentalBrnoObs' as const, lang: 'cs' as const, date: POST_DENTAL_BRNO_PUBLISHED, title: META.postDentalBrnoObs.cs.h1, description: META.postDentalBrnoObs.cs.description, image: POST_DENTAL_BRNO_CS.cover }] : []),
  { key: 'postAccWebMaps', lang: 'cs', date: POST_ACCWEBMAPS_PUBLISHED, title: META.postAccWebMaps.cs.h1, description: META.postAccWebMaps.cs.description, image: POST_ACCWEBMAPS_CS.cover },
  { key: 'postProfileMgmt', lang: 'cs', date: POST_PROFMGMT_PUBLISHED, title: META.postProfileMgmt.cs.h1, description: META.postProfileMgmt.cs.description, image: POST_PROFMGMT_CS.cover },
  { key: 'postOneTime', lang: 'cs', date: POST_ONETIME_PUBLISHED, title: META.postOneTime.cs.h1, description: META.postOneTime.cs.description, image: POST_ONETIME_CS.cover },
  { key: 'postDentalMapsObs', lang: 'cs', date: POST_MAPS_OBS_PUBLISHED, title: META.postDentalMapsObs.cs.h1, description: META.postDentalMapsObs.cs.description, image: POST_MAPS_OBS_CS.cover },
  { key: 'postDentalMapsObs', lang: 'ru', date: POST_MAPS_OBS_RU_PUBLISHED, title: META.postDentalMapsObs.ru.h1, description: META.postDentalMapsObs.ru.description, image: POST_MAPS_OBS_RU.cover },
  { key: 'postDentalProfile', lang: 'cs', date: POST_PROFILE_PUBLISHED, title: META.postDentalProfile.cs.h1, description: META.postDentalProfile.cs.description, image: POST_PROFILE_CS.cover },
  { key: 'postCncObrabeni', lang: 'cs', date: POST_CNC_PUBLISHED, title: META.postCncObrabeni.cs.h1, description: META.postCncObrabeni.cs.description, image: POST_CNC_CS.cover },
  { key: 'postWeakSeoDental', lang: 'cs', date: POST_WEAK_SEO_DENTAL_PUBLISHED, title: META.postWeakSeoDental.cs.h1, description: META.postWeakSeoDental.cs.description, image: POST_WEAK_SEO_DENTAL_CS.cover },
  { key: 'postWeakSeoDental', lang: 'ru', date: POST_WEAK_SEO_DENTAL_RU_PUBLISHED, title: META.postWeakSeoDental.ru.h1, description: META.postWeakSeoDental.ru.description, image: POST_WEAK_SEO_DENTAL_RU.cover },
  { key: 'postFaqDental', lang: 'cs', date: POST_FAQ_DENTAL_PUBLISHED, title: META.postFaqDental.cs.h1, description: META.postFaqDental.cs.description, image: POST_FAQ_DENTAL_CS.cover },
  { key: 'postFaqRealty', lang: 'cs', date: POST_FAQ_REALTY_PUBLISHED, title: META.postFaqRealty.cs.h1, description: 'Jaké otázky do FAQ zařadit, kdo odpovědi schvaluje a kam FAQ umístit.', image: POST_FAQ_REALTY_CS.cover },
  { key: 'postServicesRealty', lang: 'cs', date: POST_SERVICES_REALTY_PUBLISHED, title: META.postServicesRealty.cs.h1, description: 'Co napsat na stránku služby realitní kanceláře: pro koho je, co zahrnuje, jak probíhá a co nechat ověřit makléřem.', image: POST_SERVICES_REALTY_CS.cover },
  { key: 'postMakleriRealty', lang: 'cs', date: POST_MAKLERI_REALTY_PUBLISHED, title: META.postMakleriRealty.cs.h1, description: 'Jaké údaje o makléři uvést, co bez souhlasu nepatří a kdo texty podepisuje.', image: POST_MAKLERI_REALTY_CS.cover },
  { key: 'postKolikStojiRealty', lang: 'cs', date: POST_KOLIK_STOJI_REALTY_PUBLISHED, title: META.postKolikStojiRealty.cs.h1, description: 'Ceny konzultace, SEO Startu a Full SEO pro realitní kancelář, z čeho se cena skládá a mini kalkulačka.', image: POST_KOLIK_STOJI_REALTY_CS.cover },
  { key: 'postKolikStojiElectronics', lang: 'cs', date: POST_KOLIK_STOJI_ELECTRONICS_PUBLISHED, title: META.postKolikStojiElectronics.cs.h1, description: 'Ceny konzultace, SEO Startu a Full SEO pro obchod s elektronikou, z čeho se cena skládá a kalkulačka.', image: POST_KOLIK_STOJI_ELECTRONICS_CS.cover },
  { key: 'postKolikStojiDental', lang: 'cs', date: POST_KOLIK_STOJI_DENTAL_PUBLISHED, title: META.postKolikStojiDental.cs.h1, description: 'Ceny konzultace, SEO Startu a Full SEO pro zubní ordinaci, z čeho se cena skládá a kalkulačka.', image: POST_KOLIK_STOJI_DENTAL_CS.cover },
  { key: 'postKolikStojiDental', lang: 'ru', date: POST_SKOLKO_STOIT_DENTAL_PUBLISHED, title: META.postKolikStojiDental.ru.h1, description: META.postKolikStojiDental.ru.description, image: POST_SKOLKO_STOIT_DENTAL_RU.cover },
  { key: 'postKolikStojiGaming', lang: 'cs', date: POST_KOLIK_STOJI_GAMING_PUBLISHED, title: META.postKolikStojiGaming.cs.h1, description: 'Ceny konzultace, SEO Startu a Full SEO pro počítačovou hernu, z čeho se cena skládá a kalkulačka.', image: POST_KOLIK_STOJI_GAMING_CS.cover },
  { key: 'postElectronicsObs', lang: 'cs', date: POST_ELECTRONICS_OBS_PUBLISHED, title: META.postElectronicsObs.cs.h1, description: META.postElectronicsObs.cs.description, image: POST_ELECTRONICS_OBS_CS.cover },
  { key: 'postTiskOnline', lang: 'cs', date: POST_TISK_ONLINE_PUBLISHED, title: META.postTiskOnline.cs.h1, description: META.postTiskOnline.cs.description, image: POST_TISK_ONLINE_CS.cover },
  // Research on "soukromá klinika Praha" (brief of 23.12.2026): hidden from the list and the cards while the author's draft flag is true; the date is set by the author (empty until then).
  { key: 'blogPrivateClinicsPrice', lang: 'cs', date: POST_PRIVATE_CLINICS_PRICE_PUBLISHED, draft: POST_PRIVATE_CLINICS_PRICE_DRAFT, title: META.blogPrivateClinicsPrice.cs.h1, description: META.blogPrivateClinicsPrice.cs.description },
  { key: 'blogPrivateClinicsSerp', lang: 'cs', date: POST_PRIVATE_CLINICS_SERP_PUBLISHED, draft: POST_PRIVATE_CLINICS_SERP_DRAFT, title: META.blogPrivateClinicsSerp.cs.h1, description: META.blogPrivateClinicsSerp.cs.description, image: POST_PRIVATE_CLINICS_SERP_CS.cover },
  { key: 'postDentalChannels', lang: 'cs', date: POST_DENTAL_CHANNELS_PUBLISHED, title: META.postDentalChannels.cs.h1, description: META.postDentalChannels.cs.description, image: POST_DENTAL_CHANNELS_CS.cover },
  { key: 'postWeakSeoGaming', lang: 'cs', date: POST_WEAK_SEO_GAMING_PUBLISHED, title: META.postWeakSeoGaming.cs.h1, description: META.postWeakSeoGaming.cs.description, image: POST_WEAK_SEO_GAMING_CS.cover },
  { key: 'postWebSocialGaming', lang: 'cs', date: POST_WEB_SOCIAL_GAMING_PUBLISHED, title: META.postWebSocialGaming.cs.h1, description: META.postWebSocialGaming.cs.description, image: POST_WEB_SOCIAL_GAMING_CS.cover },
  { key: 'postDupEshop', lang: 'cs', date: POST_DUP_ESHOP_PUBLISHED, title: META.postDupEshop.cs.h1, description: META.postDupEshop.cs.description, image: POST_DUP_ESHOP_CS.cover },
  { key: 'postWebPages', lang: 'cs', date: POST_WEB_PAGES_PUBLISHED, title: META.postWebPages.cs.h1, description: META.postWebPages.cs.description, image: POST_WEB_PAGES_CS.cover },
  { key: 'postWeakSeoAcc', lang: 'cs', date: POST_WEAK_SEO_ACC_PUBLISHED, title: META.postWeakSeoAcc.cs.h1, description: META.postWeakSeoAcc.cs.description, image: POST_WEAK_SEO_ACC_CS.cover },
  { key: 'postAccountingTime', lang: 'cs', date: POST_ACCOUNTING_TIME_PUBLISHED, title: META.postAccountingTime.cs.h1, description: META.postAccountingTime.cs.description, image: POST_ACCOUNTING_TIME_CS.cover },
  { key: 'postAccountingPages', lang: 'cs', date: POST_ACCOUNTING_PAGES_PUBLISHED, title: META.postAccountingPages.cs.h1, description: META.postAccountingPages.cs.description, image: POST_ACCOUNTING_PAGES_CS.cover },
  { key: 'postAccountingLocal', lang: 'cs', date: POST_ACCOUNTING_LOCAL_PUBLISHED, title: META.postAccountingLocal.cs.h1, description: META.postAccountingLocal.cs.description, image: POST_ACCOUNTING_LOCAL_CS.cover },
  { key: 'postAccountingSmall', lang: 'cs', date: POST_ACCOUNTING_SMALL_PUBLISHED, title: META.postAccountingSmall.cs.h1, description: META.postAccountingSmall.cs.description, image: POST_ACCOUNTING_SMALL_CS.cover },
  { key: 'postAccountingNoLeads', lang: 'cs', date: POST_ACCOUNTING_NOLEADS_PUBLISHED, title: META.postAccountingNoLeads.cs.h1, description: META.postAccountingNoLeads.cs.description, image: POST_ACCOUNTING_NOLEADS_CS.cover },
  { key: 'postRealtyLocal', lang: 'cs', date: POST_REALTY_LOCAL_PUBLISHED, title: META.postRealtyLocal.cs.h1, description: META.postRealtyLocal.cs.description, image: POST_REALTY_LOCAL_CS.cover },
  { key: 'postWeakSeo', lang: 'ru', date: POST_WEAK_SEO_RU_PUBLISHED, title: META.postWeakSeo.ru.h1, description: META.postWeakSeo.ru.description, image: POST_WEAK_SEO_RU.cover },
  { key: 'postWeakSeo', lang: 'cs', date: POST_WEAK_SEO_PUBLISHED, title: META.postWeakSeo.cs.h1, description: META.postWeakSeo.cs.description, image: POST_WEAK_SEO_CS.cover },
  { key: 'postRealtyPragueDistricts', lang: 'cs', date: POST_REALTY_PRAGUE_DISTRICTS_PUBLISHED, title: META.postRealtyPragueDistricts.cs.h1, description: META.postRealtyPragueDistricts.cs.description, image: POST_REALTY_PRAGUE_DISTRICTS_CS.cover },
  { key: 'postRealtyBrnoDistricts', lang: 'cs', date: POST_REALTY_BRNO_DISTRICTS_PUBLISHED, title: META.postRealtyBrnoDistricts.cs.h1, description: META.postRealtyBrnoDistricts.cs.description, image: POST_REALTY_BRNO_DISTRICTS_CS.cover },
  { key: 'postRealtyDistricts', lang: 'cs', date: POST_REALTY_DISTRICTS_PUBLISHED, title: META.postRealtyDistricts.cs.h1, description: META.postRealtyDistricts.cs.description, image: POST_REALTY_DISTRICTS_CS.cover },
  { key: 'postRealtyPortals', lang: 'cs', date: POST_REALTY_PORTALS_PUBLISHED, title: META.postRealtyPortals.cs.h1, description: META.postRealtyPortals.cs.description, image: POST_REALTY_PORTALS_CS.cover },
  { key: 'postRealtyListings', lang: 'cs', date: POST_REALTY_LISTINGS_PUBLISHED, title: META.postRealtyListings.cs.h1, description: META.postRealtyListings.cs.description, image: POST_REALTY_LISTINGS_CS.cover },
  { key: 'postRealtySmall', lang: 'cs', date: POST_REALTY_SMALL_PUBLISHED, title: META.postRealtySmall.cs.h1, description: META.postRealtySmall.cs.description, image: POST_REALTY_SMALL_CS.cover },
  { key: 'postRealtyNoLeads', lang: 'cs', date: POST_REALTY_NOLEADS_PUBLISHED, title: META.postRealtyNoLeads.cs.h1, description: META.postRealtyNoLeads.cs.description, image: POST_REALTY_NOLEADS_CS.cover },
  { key: 'postWeakSeoRealty', lang: 'cs', date: POST_WEAK_SEO_REALTY_PUBLISHED, title: META.postWeakSeoRealty.cs.h1, description: META.postWeakSeoRealty.cs.description, image: POST_WEAK_SEO_REALTY_CS.cover },
  { key: 'postWeakSeoRealty', lang: 'ru', date: POST_WEAK_SEO_REALTY_RU_PUBLISHED, title: META.postWeakSeoRealty.ru.h1, description: META.postWeakSeoRealty.ru.description, image: POST_WEAK_SEO_REALTY_RU.cover },
  { key: 'postRealty', lang: 'cs', date: POST_REALTY_PUBLISHED, title: META.postRealty.cs.h1, description: META.postRealty.cs.description, image: POST_REALTY_CS.cover },
  { key: 'postPairs', lang: 'cs', date: POST_PAIRS_PUBLISHED, title: META.postPairs.cs.h1, description: META.postPairs.cs.description, image: POST_PAIRS_CS.cover },
  { key: 'postLangVersionsEn', lang: 'en', date: POST_LANGVERSIONS_EN_PUBLISHED, title: META.postLangVersionsEn.en.h1, description: META.postLangVersionsEn.en.description, image: POST_LANGVERSIONS_EN.cover },
  { key: 'postAccNoEnquiriesEn', lang: 'en', date: POST_ACC_NOENQ_EN_PUBLISHED, title: META.postAccNoEnquiriesEn.en.h1, description: META.postAccNoEnquiriesEn.en.description, image: POST_ACC_NOENQ_EN.cover },
  { key: 'postDentalSerpEn', lang: 'en', date: POST_DENTAL_SERP_EN_PUBLISHED, title: META.postDentalSerpEn.en.h1, description: META.postDentalSerpEn.en.description, image: POST_DENTAL_SERP_EN.cover },
  { key: 'postAccServicePageEn', lang: 'en', date: POST_ACC_SERVICE_EN_PUBLISHED, title: META.postAccServicePageEn.en.h1, description: META.postAccServicePageEn.en.description, image: POST_ACC_SERVICE_EN.cover },
  { key: 'postNoEnquiriesEn', lang: 'en', date: POST_NOENQUIRIES_EN_PUBLISHED, title: META.postNoEnquiriesEn.en.h1, description: META.postNoEnquiriesEn.en.description, image: POST_NOENQUIRIES_EN.cover },
  { key: 'postB2b', lang: 'cs', date: POST_B2B_PUBLISHED, title: META.postB2b.cs.h1, description: META.postB2b.cs.description, image: POST_B2B_CS.cover },
];

export const dedicatedPostsWithDrafts = (lang: Lang) => ALL.filter((p) => p.lang === lang);
export const dedicatedPosts = (lang: Lang) => ALL.filter((p) => p.lang === lang && !p.draft).sort((a, b) => b.date.localeCompare(a.date));

// "Výzkumy" block of the Czech blog index (brief of 22.11.2026): the articles that are the author's dated observations with numbers (tables, charts). The cards are shown HERE AND ALSO in the group of their
// niche (duplicated on purpose). To add an observation article to the block, add its key below. Czech only.
export const RESEARCH_BLOCK = {
  id: 'vyzkumy',
  title: 'Výzkumy',
  lead: 'Články s mým vlastním pozorováním výsledků vyhledávání a map: s daty, tabulkami a grafy. Je to můj pozorovací vzorek, ne průzkum trhu.',
  keys: ['postDentalMapsObs', 'postCncObrabeni', 'postTiskOnline', 'postElectronicsObs', 'postWeakSeoDental', 'postDentalBrnoObs', 'blogPrivateClinicsSerp'] as PageKey[],
};
export const researchPosts = (lang: Lang) => (lang === 'cs' ? dedicatedPosts(lang).filter((p) => RESEARCH_BLOCK.keys.includes(p.key)) : []);

// Blog index groups: every article belongs to one funnel (the goal it leads the reader to). The index shows one section per group (order below, newest article first inside a group).
type L3 = Record<Lang, string>;
export interface BlogGroup { id: string; title: L3; lead: L3; keys: PageKey[] }
export const BLOG_GROUPS: BlogGroup[] = [
  {
    id: 'audit',
    title: { cs: 'Bezplatný audit: technické chyby webu', en: 'Free audit: technical website errors', ru: 'Бесплатный аудит: технические ошибки сайта' },
    lead: { cs: 'Články o problémech, které ukáže bezplatný audit: indexace, duplicity, přesměrování a změny webu.', en: 'Articles on the problems a free audit shows: indexing, duplicates, redirects and site changes.', ru: 'Статьи о проблемах, которые показывает бесплатный аудит: индексация, дубли, редиректы и изменения сайта.' },
    keys: ['postIndexing', 'postNotShown', 'postSeoAudit', 'postDuplicates', 'postRedirects', 'postNewSite', 'postRedesign', 'postDupEshop'],
  },
  {
    id: 'consulting',
    title: { cs: 'SEO konzultace: před rozhodnutím', en: 'SEO consultation: before you decide', ru: 'SEO-консультация: перед решением' },
    lead: { cs: 'Redesign a migrace webu, výběr SEO specialisty a SEO plán: co zkontrolovat a na co se zeptat.', en: 'Website redesign and migration, choosing an SEO specialist and the SEO plan: what to check and what to ask.', ru: 'Редизайн и миграция сайта, выбор SEO-специалиста и SEO-план: что проверить и о чём спросить.' },
    keys: ['postRedesignPlan', 'postSelectSpecialist', 'postSeoPlan'],
  },
  {
    id: 'choose',
    title: { cs: 'Jak vybrat první krok v SEO', en: 'Choosing the first step in SEO', ru: 'Как выбрать первый шаг в SEO' },
    lead: { cs: 'Audit, konzultace, Start nebo reklama: co se hodí jako první.', en: 'Audit, consultation, Start or ads: what fits first.', ru: 'Аудит, консультация, Старт или реклама: с чего начать.' },
    keys: ['postOneTime', 'postProfileMgmt', 'postChoose', 'postAds', 'postWebPages', 'postSeoNeboReklama'],
  },
  {
    id: 'translation',
    title: { cs: 'Překladatelské agentury', en: 'Translation agencies', ru: 'Переводческие агентства' },
    lead: { cs: 'Jak překladatelská agentura získává klienty a poptávky z webu.', en: 'How a translation agency gets clients and enquiries from its website.', ru: 'Как переводческое агентство получает клиентов и заявки с сайта.' },
    keys: ['postNoLeads', 'postClients', 'postB2b', 'postPairs', 'postWeakSeo', 'postNoEnquiriesEn', 'postLangVersionsEn'],
  },
  {
    id: 'realty',
    title: { cs: 'Realitní kanceláře', en: 'Real estate agencies', ru: 'Агентства недвижимости' },
    lead: { cs: 'Web, nabídky, čtvrti, mapy a portály z pohledu realitní kanceláře.', en: 'Website, listings, neighbourhoods, maps and portals from a real estate agency’s point of view.', ru: 'Сайт, объявления, районы, карты и порталы с точки зрения агентства недвижимости.' },
    keys: ['postRealty', 'postRealtyNoLeads', 'postRealtySmall', 'postRealtyListings', 'postRealtyPortals', 'postRealtyDistricts', 'postRealtyPragueDistricts', 'postRealtyBrnoDistricts', 'postRealtyLocal', 'postWeakSeoRealty', 'postFaqRealty', 'postServicesRealty', 'postMakleriRealty', 'postKolikStojiRealty'],
  },
  {
    id: 'machinery',
    title: { cs: 'Strojírenské firmy', en: 'Machinery companies', ru: 'Машиностроительные фирмы' },
    lead: { cs: 'Pozorování webů strojírenských firem ve výsledcích vyhledávání.', en: 'Observations of machinery company websites in search results.', ru: 'Наблюдения за сайтами машиностроительных фирм в поисковой выдаче.' },
    keys: ['postCncObrabeni'],
  },
  {
    id: 'electronics',
    title: { cs: 'Obchody s elektronikou', en: 'Electronics stores', ru: 'Магазины электроники' },
    lead: { cs: 'Pozorování webů obchodů s elektronikou ve výsledcích vyhledávání.', en: 'Observations of electronics store websites in search results.', ru: 'Наблюдения за сайтами магазинов электроники в поисковой выдаче.' },
    keys: ['postKolikStojiElectronics', 'postElectronicsObs'],
  },
  {
    id: 'printing',
    title: { cs: 'Tiskárny a polygrafie', en: 'Printing companies', ru: 'Типографии' },
    lead: { cs: 'Pozorování webů tiskových služeb ve výsledcích vyhledávání.', en: 'Observations of print service websites in search results.', ru: 'Наблюдения за сайтами типографий в поисковой выдаче.' },
    keys: ['postTiskOnline'],
  },
  {
    id: 'accounting',
    title: { cs: 'Účetní kanceláře', en: 'Accounting firms', ru: 'Бухгалтерские фирмы' },
    lead: { cs: 'Jak účetní kancelář získává nové klienty.', en: 'How an accounting firm gets new clients.', ru: 'Как бухгалтерская фирма получает новых клиентов.' },
    keys: ['postAccountingChannels', 'postAccountingNoLeads', 'postAccountingSmall', 'postAccWebMaps', 'postAccountingLocal', 'postAccountingPages', 'postAccountingTime', 'postWeakSeoAcc', 'postAccNoEnquiriesEn', 'postAccServicePageEn'],
  },
  {
    id: 'dental',
    title: { cs: 'Zubní ordinace', en: 'Dental practices', ru: 'Стоматологии' },
    lead: { cs: 'Pozorování webů zubních ordinací ve výsledcích vyhledávání.', en: 'Observations of dental practice websites in search results.', ru: 'Наблюдения за сайтами стоматологий в поисковой выдаче.' },
    keys: ['postKolikStojiDental', 'postDentalWebMaps', 'postDentalMapsObs', 'postDentalProfile', 'postWeakSeoDental', 'postDentalBrnoObs', 'postFaqDental', 'postDentalChannels', 'postDentalSerpEn'],
  },
  {
    id: 'clinics',
    title: { cs: 'Soukromé kliniky', en: 'Private clinics', ru: 'Частные клиники' },
    lead: { cs: 'Pozorování webů soukromých klinik ve výsledcích vyhledávání.', en: 'Observations of private clinic websites in search results.', ru: 'Наблюдения за сайтами частных клиник в результатах поиска.' },
    keys: ['blogPrivateClinicsSerp', 'blogPrivateClinicsPrice'],
  },
  {
    id: 'gaming',
    title: { cs: 'Počítačové herny', en: 'Computer clubs', ru: 'Компьютерные клубы' },
    lead: { cs: 'Pozorování webů počítačových heren ve výsledcích vyhledávání.', en: 'Observations of computer club websites in search results.', ru: 'Наблюдения за сайтами компьютерных клубов в поисковой выдаче.' },
    keys: ['postKolikStojiGaming', 'postWeakSeoGaming', 'postWebSocialGaming'],
  },
  {
    id: 'fitness',
    title: { cs: 'Онлайн-фитнес и wellness', en: 'Онлайн-фитнес и wellness', ru: 'Онлайн-фитнес и wellness' },
    lead: { cs: 'Сколько стоит SEO для онлайн-фитнеса и wellness.', en: 'Сколько стоит SEO для онлайн-фитнеса и wellness.', ru: 'Сколько стоит SEO для онлайн-фитнеса и wellness.' },
    keys: ['postSkolkoStoitFitness'],
  },
  {
    id: 'finance',
    title: { cs: 'Finanční poradci', en: 'Financial consultants', ru: 'Финансовые консультанты' },
    lead: { cs: 'Jak finanční poradce získává klienty.', en: 'How a financial consultant gets clients.', ru: 'Как финансовый консультант получает клиентов.' },
    keys: ['postFinanceChannels'],
  },
];

// Articles of a language grouped by funnel (empty groups are dropped). Articles that belong to no group would be lost, so the build fails on them.
export const dedicatedPostGroups = (lang: Lang) => {
  const posts = dedicatedPosts(lang);
  const listed = new Set(BLOG_GROUPS.flatMap((g) => g.keys));
  const orphan = ALL.filter((p) => !listed.has(p.key));
  if (orphan.length) throw new Error(`blog articles without a group: ${orphan.map((p) => p.key).join(', ')}`);
  return BLOG_GROUPS.map((g) => ({ group: g, posts: posts.filter((p) => g.keys.includes(p.key)) })).filter((x) => x.posts.length > 0);
};
