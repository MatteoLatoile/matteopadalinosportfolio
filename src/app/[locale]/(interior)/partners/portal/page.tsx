import type { Metadata } from "next";
import { PartnerWorkspace } from "@/components/partner-workspace";
export const metadata:Metadata={title:"Partner workspace",robots:{index:false,follow:false}};
export default function Page(){return <PartnerWorkspace/>;}
