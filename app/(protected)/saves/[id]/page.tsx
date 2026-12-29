import { getSaveById } from "@/features/saves/getSaveById";
import { Typography } from "@/shared/ui/Typography";
import { notFound } from "next/navigation";
import { SavePageStatistics } from "../components/SavePageStatistics/SavePageStatistics";
import { SaveStatisticModalProvider } from "@/features/saves/lib/SaveStatisticModalProvider";
import { AddSaveStatisticModal } from "@/features/saves/ui/AddSaveStatisticModal";
import { SaveGeneralInfo } from "../components/SaveGeneralInfo";
import { SaveImages } from "../components/SaveImages";

export default async function SavePage({ params }: PageProps<"/saves/[id]">) {
  const { id } = await params;
  const save = await getSaveById(id);

  if (!save) {
    return notFound();
  }

  console.log(save);

  return (
    <SaveStatisticModalProvider>
      <div>
        <section className="bg-surface-bg-surface -mx-page-margin px-page-margin flex flex-col justify-center text-center gap-space-md pb-[92px] mb-[92px]">
          <Typography.Display size="lg" as="h1" className="w-full my-space-xl">
            {save.name}
          </Typography.Display>
          <div
            data-empty={save.images.length === 0 || undefined}
            className="aspect-3/1 relative rounded-xs w-full bg-cover bg-center bg-no-repeat p-inset-md flex justify-center items-end data-empty-bg-red-500"
            style={{ backgroundImage: `url(${save.images[0]})` }}
            role="img"
            aria-label={save.name}
          >
            <SaveGeneralInfo save={save} />
          </div>
        </section>
        <SaveImages save={save} />
        <SavePageStatistics save={save} />
        <AddSaveStatisticModal saveId={save.id} />
      </div>
    </SaveStatisticModalProvider>
  );
}
