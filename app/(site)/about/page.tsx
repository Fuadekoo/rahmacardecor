import type { Metadata } from "next";
import Image from "next/image";
import { ContactBand } from "@/components/site/contact-band";
import { PageHeader, Paragraphs, ToConfirm } from "@/components/site/page-parts";
import { getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getSettings();
  return pageMetadata({
    title: "About us",
    description: `Who we are and how ${business.name} approaches car accessories, decoration and customization.`,
    path: "/about",
  });
}

export default async function AboutPage() {
  const { about, home } = await getSettings();
  return (
    <>
      <PageHeader title={about.title} />

      <section className="section-y">
        <div className="wrap-page grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="reveal relative aspect-3/2 overflow-hidden rounded-sm lg:aspect-auto lg:min-h-[34rem]">
            <Image src={about.image} alt="" fill preload sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover object-[50%_62%]" />
          </div>
          <div className="self-center">
            <h2 className="display text-3xl sm:text-4xl">Who we are</h2>
            <Paragraphs text={about.overview} className="mt-6 text-lg text-steel" />
            {about.story ? (
              <>
                <h2 className="display mt-12 text-3xl">Our story</h2>
                <Paragraphs text={about.story} className="mt-6 text-lg text-steel" />
              </>
            ) : (
              <div className="mt-8 empty:hidden">
                <ToConfirm>the business&apos;s story (when it started, who founded it). Visitors don&apos;t see this note.</ToConfirm>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-mist section-y">
        <div className="wrap-page grid gap-12 md:grid-cols-2 lg:gap-20">
          {[["Our mission", about.mission], ["Our vision", about.vision]].map(
            ([title, text]) =>
              text && (
                <div key={title}>
                  <h2 className="font-semibold text-brand-deep">{title}</h2>
                  <p className="display mt-4 text-2xl leading-snug! sm:text-3xl">{text}</p>
                </div>
              ),
          )}
        </div>
      </section>

      <section className="section-y">
        <div className="wrap-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="display text-3xl sm:text-4xl">What we hold ourselves to</h2>
            <dl className="mt-8">
              {about.values.map(({ label, value }) => (
                <div key={label} className="border-t py-5">
                  <dt className="text-lg font-semibold">{label}</dt>
                  <dd className="mt-1 text-lg text-steel">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {about.quality && (
            <div>
              <h2 className="display text-3xl sm:text-4xl">Our commitment to quality</h2>
              <Paragraphs text={about.quality} className="mt-6 text-lg text-steel" />
              <div className="relative mt-8 aspect-3/2 overflow-hidden rounded-sm">
                <Image src="/images/dashboard-stitching.jpg" alt="Double contrast stitching along a dashboard" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </div>
            </div>
          )}
        </div>
      </section>

      {home.why.length > 0 && (
        <section className="section-y bg-mist">
          <div className="wrap-page">
            <h2 className="display text-3xl sm:text-4xl">Why drivers choose us</h2>
            <dl className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {home.why.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-lg font-semibold">{label}</dt>
                  <dd className="mt-2 text-steel">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}
      <ContactBand />
    </>
  );
}
