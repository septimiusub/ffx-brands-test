"use client";

import { Smartphone, ScanLine, Download, ChefHat } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const DEEP_LINK_URL = "https://foodfix.app/create-recipe";

const steps = [
  { icon: ScanLine, label: "Scan QR code" },
  { icon: Download, label: "Download or open app" },
  { icon: ChefHat, label: "Create your recipe" },
];

interface CreateRecipeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateRecipeModal({
  open,
  onOpenChange,
}: CreateRecipeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent variant="glass" className="sm:max-w-md">
        <DialogHeader className="items-center text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-1">
            <Smartphone className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle>Create a Recipe</DialogTitle>
          <DialogDescription>
            Recipes are created using the FoodFix mobile app. Scan the QR code
            below to get started.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center py-4">
          <div className="rounded-xl bg-white p-4">
            <QRCodeSVG
              value={DEEP_LINK_URL}
              size={180}
              level="M"
              fgColor="#18181b"
            />
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-0 px-2">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5 w-24">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary">
                  <step.icon className="h-4 w-4" />
                </div>
                <span className="text-[11px] text-muted-foreground text-center leading-tight">
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="h-px w-6 bg-border -mt-5 shrink-0" />
              )}
            </div>
          ))}
        </div>

        {/* App store links */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <a
            href="https://apps.apple.com/app/foodfix"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
          >
            App Store
          </a>
          <span className="text-muted-foreground/50">|</span>
          <a
            href="https://play.google.com/store/apps/details?id=com.foodfix"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
          >
            Google Play
          </a>
        </div>

        <DialogFooter className="sm:justify-center gap-2 pt-2">
          <DialogClose asChild>
            <Button className="w-full sm:w-auto">Got it</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
