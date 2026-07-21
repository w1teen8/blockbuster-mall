"use client";

import { motion } from "framer-motion";
import { useMall } from "@/hooks/useMall";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeSearchBar } from "@/components/home/HomeSearchBar";
import { BannerCarousel } from "@/components/home/BannerCarousel";
import { MarqueeBanner } from "@/components/home/MarqueeBanner";
import { QuickCategories } from "@/components/home/QuickCategories";
import { InfoGrid } from "@/components/home/InfoGrid";
import { EventsList } from "@/components/home/EventsList";
import { FloorsList } from "@/components/home/FloorsList";
import { SectionHeader } from "@/components/ui-mall/SectionHeader";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export function HomeScreen() {
  const { mallId, info, categories, quickCategoryIds, promotions, news, floors } = useMall();
  const marqueeItems = [
    `БІЛЬШЕ ${info.totalStores} БРЕНДІВ`,
    `${floors.length} РІВНІ ТРЦ`,
    "РОЗВАГИ ДЛЯ ВСІЄЇ РОДИНИ",
    "АКЦІЇ ЩОТИЖНЯ",
  ];
  const quickCategories = quickCategoryIds
    .map((id) => categories.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <motion.div
      key={mallId}
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: 0.06 }}
      className="pb-8"
    >
      <motion.div variants={fadeUp}>
        <HomeHeader />
      </motion.div>
      <motion.div variants={fadeUp}>
        <HomeSearchBar />
      </motion.div>
      <motion.div variants={fadeUp}>
        <BannerCarousel slides={promotions.slice(0, 4)} />
      </motion.div>
      <motion.div variants={fadeUp}>
        <MarqueeBanner items={marqueeItems} />
      </motion.div>
      <motion.div variants={fadeUp}>
        <QuickCategories categories={quickCategories} />
      </motion.div>
      <motion.div variants={fadeUp}>
        <InfoGrid />
      </motion.div>

      <motion.div variants={fadeUp} className="mt-7">
        <SectionHeader title="Зараз у ТРЦ" subtitle="Акції та новини" href="/promotions" />
        <div className="mt-3">
          <EventsList promotions={promotions} news={news} />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-7">
        <SectionHeader title="Поверхи" subtitle={`${floors.length} рівнів ТРЦ`} href="/navigation" actionLabel="Карта" />
        <div className="mt-3">
          <FloorsList floors={floors} />
        </div>
      </motion.div>
    </motion.div>
  );
}
