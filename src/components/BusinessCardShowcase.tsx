"use client";

import { useState } from "react";
import { BusinessCard } from "./BusinessCard";
import { Download } from "lucide-react";
import { Button } from "./ui/button";

const cardData = [
  {
    id: 1,
    headline: "Your Audience. Your Economy.",
    body: "Launch your own token. Set your perks. Reward your biggest fans.\nInOrbyt gives creators real ownership — not just another platform.",
    hasQR: true,
  },
  {
    id: 2,
    headline: "Support isn't a donation. It's an investment.",
    body: "Collect a creator's token to unlock perks, back projects, and grow with them.\nSupport with upside — not just a tip jar.",
    hasQR: false,
  },
  {
    id: 3,
    headline: "Get paid in community, not just cash.",
    body: "Work with creators who pay in their own token. Build a portfolio. Share in their success.",
    hasQR: false,
  },
  {
    id: 4,
    headline: "One platform. One token. Full control.",
    body: "InOrbyt replaces the patchwork of Patreon, Fiverr, and Discord.\nCreate, fund, and hire — all in one place.",
    hasQR: false,
  },
  {
    id: 5,
    headline: "Crypto wallets made easy.",
    body: "Whether you're crypto-fluent or brand new, getting started takes just a few simple steps.\nNo jargon. No confusion. Just ownership.",
    hasQR: false,
  },
  {
    id: 6,
    headline: "Collect. Create. Collaborate.",
    body: "Every fan and creator gets a wallet by default.\nTurn engagement into real value.",
    hasQR: false,
  },
];

export function BusinessCardShowcase() {
  const [selectedCard, setSelectedCard] = useState<number | null>(null);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-white mb-2" style={{ fontFamily: 'DM Serif Display, serif' }}>
          InOrbyt Business Cards
        </h1>
        <p className="text-slate-400">
          Double-sided circular cards (3.5" diameter) • Click to flip
        </p>
        <div className="flex gap-4 justify-center mt-6">
          <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
            <Download className="size-4 mr-2" />
            Export PNG (300dpi)
          </Button>
          <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
            <Download className="size-4 mr-2" />
            Export for Instagram
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {cardData.map((card) => (
          <BusinessCard
            key={card.id}
            headline={card.headline}
            body={card.body}
            hasQR={card.hasQR}
            isSelected={selectedCard === card.id}
            onClick={() => setSelectedCard(selectedCard === card.id ? null : card.id)}
          />
        ))}
      </div>

      <div className="mt-16 text-center text-slate-400 text-sm">
        <p className="mb-2">Design specifications: Deep teal (#083D3C) • Burnt orange (#E47E44) • Warm cream (#F9F3EA)</p>
        <p>Typography: DM Serif Display • Inter Regular</p>
      </div>
    </div>
  );
}
