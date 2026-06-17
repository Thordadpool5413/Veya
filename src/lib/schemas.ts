import { z } from "zod";
import {
  bodyClueOptions,
  cravingOptions,
  flowOptions,
  journalEntryTypes,
  moodOptions,
  painOptions,
  privacyOptions,
  productFeelOptions,
  productTypes,
} from "@/lib/constants";
import { answerDepthValues, companionToneValues } from "@/lib/companion";

const moodEnum = z.enum(moodOptions as [string, ...string[]]);
const bodyClueEnum = z.enum(bodyClueOptions as [string, ...string[]]);
const flowEnum = z.enum(flowOptions as [string, ...string[]]);
const painEnum = z.enum(painOptions as [string, ...string[]]);
const cravingEnum = z.enum(cravingOptions as [string, ...string[]]);
const productFeelEnum = z.enum(productFeelOptions as [string, ...string[]]);
const journalEntryTypeEnum = z.enum(journalEntryTypes as [string, ...string[]]);
const productTypeEnum = z.enum(productTypes as [string, ...string[]]);
const privacyPreferenceEnum = z.enum(privacyOptions.map((option) => option.value) as [
  string,
  ...string[],
]);
const companionToneEnum = z.enum(companionToneValues);
const answerDepthEnum = z.enum(answerDepthValues);

export const onboardingSchema = z
  .object({
    nickname: z.string().trim().min(1, "Pick a nickname").max(24, "Keep it short"),
    exactAge: z.coerce.number().int().min(10).max(18),
    privacyPreference: privacyPreferenceEnum,
    guardianName: z.string().trim().optional().or(z.literal("")),
    guardianEmail: z.string().trim().email("Add a valid email").optional().or(z.literal("")),
    guardianConsent: z.boolean().default(false),
    theme: z.string().min(1),
    companionTone: companionToneEnum,
    answerDepth: answerDepthEnum,
  })
  .superRefine((value, context) => {
    if (value.exactAge <= 12) {
      if (!value.guardianName?.trim()) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Guardian name is required for ages 10 to 12",
          path: ["guardianName"],
        });
      }

      if (!value.guardianEmail?.trim()) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Guardian email is required for ages 10 to 12",
          path: ["guardianEmail"],
        });
      }

      if (!value.guardianConsent) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Guardian consent is required before full account use",
          path: ["guardianConsent"],
        });
      }
    }
  });

export const dailyCheckInSchema = z.object({
  mood: moodEnum,
  bodyClue: bodyClueEnum,
  flow: flowEnum,
  painLevel: painEnum,
  craving: cravingEnum,
  comfortItem: z.string().trim().min(1, "Add a comfort item"),
  productFeel: productFeelEnum,
  journalNote: z.string().trim().max(500).optional().or(z.literal("")),
});

export const journalEntrySchema = z.object({
  entryType: journalEntryTypeEnum,
  title: z.string().trim().min(1, "Add a title").max(80),
  content: z.string().trim().min(1, "Add a note").max(1000),
  mood: moodEnum.or(z.literal("")),
  tags: z.string().trim().max(120).optional().or(z.literal("")),
  sharedWithGuardian: z.boolean().default(false),
});

export const bodyEntrySchema = z.object({
  startDate: z.string().trim().min(1, "Add a start date"),
  endDate: z.string().trim().min(1, "Add an end date"),
  flowLevel: flowEnum,
  symptoms: z.string().trim().max(200),
  painLevel: painEnum,
  moodConnection: z.string().trim().max(200),
  sleep: z.string().trim().max(200),
  energy: z.string().trim().max(200),
  notes: z.string().trim().max(500),
});

export const comfortKitSchema = z.object({
  productType: productTypeEnum,
  comfortRating: z.coerce.number().int().min(1).max(5),
  leakConcern: z.coerce.number().int().min(1).max(5),
  schoolUse: z.coerce.number().int().min(1).max(5),
  nightUse: z.coerce.number().int().min(1).max(5),
  wouldUseAgain: z.boolean().default(false),
  wantsAdultHelp: z.boolean().default(false),
  notes: z.string().trim().max(500),
});

export const askSchema = z.object({
  prompt: z.string().trim().min(1, "Ask Veya something").max(500),
});
