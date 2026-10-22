import { PlayCircle } from "@untitledui/icons";
import { site } from "@/content/site";
import { getYouTubeId } from "@/lib/youtube";

/** YouTube embed for the self-introduction video, with a placeholder until `site.introVideoUrl` is set. */
export const IntroVideo = () => {
    const videoId = getYouTubeId(site.introVideoUrl);

    return (
        <div className="relative mx-auto w-full max-w-4xl">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[28px] bg-linear-to-br from-brand-200 via-brand-50 to-transparent blur-sm" />
            <div className="overflow-hidden rounded-2xl bg-[#0b0f0a] shadow-2xl ring-1 ring-black/10">
                {videoId ? (
                    <iframe
                        className="aspect-video w-full"
                        src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
                        title={`Meet ${site.shortName} in 60 seconds`}
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                    />
                ) : (
                    <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-4 p-6 text-center">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[linear-gradient(to_right,rgb(118_185_0/0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgb(118_185_0/0.12)_1px,transparent_1px)] bg-size-[40px_40px]"
                        />
                        <span className="relative flex size-16 items-center justify-center rounded-full bg-brand-500/15 ring-1 ring-brand-500/40 md:size-20">
                            <PlayCircle className="size-8 text-brand-400 md:size-10" aria-hidden="true" />
                        </span>
                        <div className="relative">
                            <p className="font-mono text-sm text-brand-400">{site.name}</p>
                            <p className="mt-1 text-lg font-semibold text-white md:text-xl">AI Engineering → AI Infrastructure</p>
                            <p className="mt-2 text-sm text-white/60">Intro video coming soon.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
