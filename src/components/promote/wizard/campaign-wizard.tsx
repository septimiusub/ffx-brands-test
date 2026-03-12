"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Check } from "lucide-react";
import { StepCampaignName } from "./steps/step-campaign-name";
import { StepCountries } from "./steps/step-countries";
import { StepBudget } from "./steps/step-budget";
import { StepSchedule } from "./steps/step-schedule";
import { StepAudience } from "./steps/step-audience";
import { StepBidding } from "./steps/step-bidding";
import { StepAds } from "./step-ads";
import { StepConfirmation } from "./steps/step-confirmation";
import { createCampaign, addAdToCampaign, updateCampaign, removeAdFromCampaign } from "@/data/promote-repository";
import { CHANNELS, getChannelRoutes, PROMOTE_ROUTES, DEFAULT_MAX_BID } from "@/lib/promote-constants";
import type {
  AdChannel,
  Campaign,
  CampaignObjective,
  CampaignFormData,
} from "@/types/promote";

interface CampaignWizardProps {
  channel: AdChannel;
  orgId: string;
  mode?: "create" | "edit";
  initialCampaign?: Campaign;
}

const TOTAL_STEPS = 8;

const STEP_META: Record<number, { title: string; description: string }> = {
  1: { title: "Campaign Name", description: "Name your campaign" },
  2: { title: "Countries", description: "Select target countries" },
  3: { title: "Budget", description: "Set your spending limits" },
  4: { title: "Schedule", description: "Choose start and end dates" },
  5: { title: "Audience", description: "Define your target audience" },
  6: { title: "Bidding", description: "Set your bid strategy" },
  7: { title: "Create Ads", description: "Build your ad creatives" },
  8: { title: "Confirmation", description: "Review and submit" },
};

const DEFAULT_FORM_DATA: CampaignFormData = {
  name: "",
  countries: [],
  dailyBudget: 10,
  currency: "EUR",
  startDate: new Date().toISOString().split("T")[0],
  targeting: { audienceMode: "all" },
  bidStrategy: { type: "manual_cpt" },
  maxBid: DEFAULT_MAX_BID,
  ads: [],
};

export function CampaignWizard({ channel, orgId, mode = "create", initialCampaign }: CampaignWizardProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<CampaignFormData>(() => {
    if (mode === "edit" && initialCampaign) {
      return {
        name: initialCampaign.name,
        countries: initialCampaign.countries,
        dailyBudget: initialCampaign.dailyBudget,
        totalBudget: initialCampaign.totalBudget,
        currency: initialCampaign.currency,
        startDate: initialCampaign.startDate,
        endDate: initialCampaign.endDate,
        targeting: initialCampaign.targeting,
        bidStrategy: initialCampaign.bidStrategy,
        maxBid: initialCampaign.maxBid,
        ads: initialCampaign.ads.map((ad) => ({
          id: ad.id,
          name: ad.name,
          creative: ad.creative,
        })),
      };
    }
    return { ...DEFAULT_FORM_DATA };
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const routes = getChannelRoutes(channel);

  const updateFormData = (updates: Partial<CampaignFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return formData.countries.length > 0;
      case 3:
        return formData.dailyBudget >= 5;
      case 4:
        return formData.startDate.length > 0;
      case 5:
        return true;
      case 6:
        return formData.maxBid > 0;
      case 7:
        return formData.ads.length > 0;
      case 8:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
    } else {
      router.push(PROMOTE_ROUTES.newCampaign);
    }
  };

  const handleSubmit = async (asDraft: boolean = false) => {
    setIsSubmitting(true);

    try {
      if (mode === "edit" && initialCampaign) {
        const status = initialCampaign.status === "rejected"
          ? "pending_review"
          : asDraft
          ? "draft"
          : initialCampaign.status;

        updateCampaign(initialCampaign.id, {
          name: formData.name,
          countries: formData.countries,
          dailyBudget: formData.dailyBudget,
          totalBudget: formData.totalBudget,
          currency: formData.currency,
          startDate: formData.startDate,
          endDate: formData.endDate,
          targeting: formData.targeting,
          bidStrategy: formData.bidStrategy,
          maxBid: formData.maxBid,
          status,
          ...(initialCampaign.status === "rejected" ? { rejectionReason: undefined, rejectedAt: undefined } : {}),
        });

        const existingAdIds = initialCampaign.ads.map((a) => a.id);
        const currentAdIds = formData.ads.filter((a) => a.id).map((a) => a.id!);

        for (const adId of existingAdIds) {
          if (!currentAdIds.includes(adId)) {
            removeAdFromCampaign(initialCampaign.id, adId);
          }
        }

        for (const ad of formData.ads) {
          if (!ad.id) {
            addAdToCampaign(initialCampaign.id, {
              name: ad.name,
              status: asDraft ? "paused" : "pending_review",
              creative: ad.creative,
            });
          }
        }

        router.push(routes.campaign(initialCampaign.id));
      } else {
        const objective = getDefaultObjective(channel);

        const campaign = createCampaign({
          orgId,
          channel,
          name: formData.name,
          objective,
          status: asDraft ? "draft" : "pending_review",
          dailyBudget: formData.dailyBudget,
          totalBudget: formData.totalBudget,
          currency: formData.currency,
          startDate: formData.startDate,
          endDate: formData.endDate,
          countries: formData.countries,
          targeting: formData.targeting,
          bidStrategy: formData.bidStrategy,
          maxBid: formData.maxBid,
        });

        for (const ad of formData.ads) {
          addAdToCampaign(campaign.id, {
            name: ad.name,
            status: asDraft ? "paused" : "pending_review",
            creative: ad.creative,
          });
        }

        router.push(routes.campaign(campaign.id));
      }
    } catch (error) {
      console.error("Failed to save campaign:", error);
      setIsSubmitting(false);
    }
  };

  const progress = (currentStep / TOTAL_STEPS) * 100;
  const isLastStep = currentStep === TOTAL_STEPS;
  const stepMeta = STEP_META[currentStep];

  return (
    <div className="flex flex-col h-full">
      {/* Progress bar: pinned at top, never scrolls */}
      <div className="shrink-0 border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">{stepMeta.title}</span>
            <span className="text-sm text-muted-foreground">
              Step {currentStep} of {TOTAL_STEPS}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2">{stepMeta.description}</p>
        </div>
      </div>

      {/* Step content: scrollable middle section */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-6 py-8">
          {currentStep === 1 && (
            <StepCampaignName
              formData={formData}
              onUpdate={updateFormData}
              channel={channel}
            />
          )}
          {currentStep === 2 && (
            <StepCountries
              formData={formData}
              onUpdate={updateFormData}
            />
          )}
          {currentStep === 3 && (
            <StepBudget
              formData={formData}
              onUpdate={updateFormData}
            />
          )}
          {currentStep === 4 && (
            <StepSchedule
              formData={formData}
              onUpdate={updateFormData}
            />
          )}
          {currentStep === 5 && (
            <StepAudience
              formData={formData}
              onUpdate={updateFormData}
              channel={channel}
            />
          )}
          {currentStep === 6 && (
            <StepBidding
              formData={formData}
              onUpdate={updateFormData}
              channel={channel}
            />
          )}
          {currentStep === 7 && (
            <StepAds
              formData={formData}
              onUpdate={updateFormData}
              channel={channel}
              orgId={orgId}
            />
          )}
          {currentStep === 8 && (
            <StepConfirmation
              formData={formData}
              channel={channel}
            />
          )}
        </div>
      </div>

      {/* CTA buttons: pinned at bottom, never scrolls */}
      <div className="shrink-0 border-t bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-3xl px-6 py-4 flex justify-between items-center">
          <Button variant="ghost" onClick={handleBack} disabled={isSubmitting}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            {currentStep === 1 ? "Cancel" : "Back"}
          </Button>

          {isLastStep ? (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => handleSubmit(true)}
                disabled={isSubmitting}
              >
                Save as Draft
              </Button>
              <Button
                onClick={() => handleSubmit(false)}
                disabled={isSubmitting}
              >
                Submit for Review
                <Check className="ml-2 h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Button onClick={handleNext} disabled={!canProceed() || isSubmitting}>
              Continue
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function getDefaultObjective(channel: AdChannel): CampaignObjective {
  switch (channel) {
    case "recipe_ads":
      return "recipe_views";
    case "ingredient_ads":
      return "ingredient_taps";
    case "media_ads":
      return "brand_awareness";
  }
}
