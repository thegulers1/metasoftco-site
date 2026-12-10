import { SportsCardPage, sportsCardMetadata } from "../_sports-card/SportsCardPage";

const SLUG = "basketbolcu-karti-aktivasyonu";

export const revalidate = 3600;
export const metadata = sportsCardMetadata(SLUG);

export default function Page() {
    return <SportsCardPage slug={SLUG} />;
}
