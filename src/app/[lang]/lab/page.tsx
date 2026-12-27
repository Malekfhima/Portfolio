import type { Metadata } from "next";
import { PageHeader } from "@/components/hardware-ui";
import { Architecture, MqttDiagram } from "@/components/lab/Diagrams";
import { DividerBench } from "@/components/lab/DividerBench";
import { PinoutViewer } from "@/components/lab/PinoutViewer";
import { SensorBench } from "@/components/lab/SensorBench";
import { Terminal } from "@/components/terminal/Terminal";
import { pageMetadata } from "@/lib/metadata";
import { getPageLocale, type LangParams } from "@/lib/params";

export async function generateMetadata(props: LangParams): Promise<Metadata> {
  const { lang, t } = await getPageLocale(props);
  return pageMetadata(lang, "/lab", t.lab.metaTitle, t.lab.metaDescription);
}

export default async function LabPage(props: LangParams) {
  const { t } = await getPageLocale(props);
  return (
    <>
      <PageHeader code={t.lab.code} title={t.lab.title}>{t.lab.intro}</PageHeader>
      <div className="shell grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="lg:col-span-2"><SensorBench /></div>
        <PinoutViewer />
        <DividerBench />
        <MqttDiagram />
        <Architecture />
        <div className="lg:col-span-2"><Terminal /></div>
      </div>
    </>
  );
}
