import type {Metadata} from "next";
import {Partners} from "@/components/partners";
import {resolveLocale} from "@/i18n/dictionary";
import {alternatesFor} from "@/lib/seo";
import {partnerText} from "@/lib/partner-text";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const locale=await resolveLocale(params);return {title:partnerText[locale].label,description:partnerText[locale].lead,alternates:alternatesFor(locale,"partners")};}
export default function Page(){return <Partners/>;}
