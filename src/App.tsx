import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/interfaces-carousel"

const projects = [
    {
        name: "AETHER",
        logoColor: "#007676",
        meta: ["[ STRATEGY ]", "[ CATEGORY ]", "[ YEAR : 2024 ]"],
        desc: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat.",
        img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000"
    },
    {
        name: "KINETIC",
        logoColor: "#2D4B37",
        meta: ["[ RESEARCH ]", "[ HERITAGE ]", "[ YEAR : 2023 ]"],
        desc: "Designing a cultural landmark experience. We conducted qualitative research to support decision-making aligned with heritage preservation.",
        img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=1000"
    },
    {
        name: "VERDANT",
        logoColor: "#1a2e22",
        meta: ["[ FINANCE ]", "[ ADVOCACY ]", "[ YEAR : 2024 ]"],
        desc: "Translating inclusion into measurable financial outcomes. We designed and strengthened frameworks that protect individuals and communities.",
        img: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=1000"
    },
    {
        name: "NOVA",
        logoColor: "#768e54",
        meta: ["[ GESI ]", "[ RESEARCH ]", "[ YEAR : 2022 ]"],
        desc: "A deep dive into community-centered approaches. Our work ensured strategies were practical and grounded in heritage sites.",
        img: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=1000"
    },
    {
        name: "ORBIT",
        logoColor: "#000000",
        meta: ["[ BRAND ]", "[ STRATEGY ]", "[ YEAR : 2023 ]"],
        desc: "Articulating identity and impact for a global audience. This included storytelling and advocacy strategy to improve operational effectiveness.",
        img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1000"
    }
]

export default function App() {
    return (
        <div className="w-full">
            <div className="projects-header mb-10 md:mb-20 ml-0 relative z-[5]">
                <h2 className="projects-section-title md:text-[6rem] text-primary font-['Soliden-Bold'] leading-[0.9] m-0">Projects</h2>
            </div>

            <Carousel orientation="horizontal" opts={{ loop: true }} className="w-full">
                <CarouselContent className="-ml-0">
                    {projects.map((project, index) => (
                        <CarouselItem key={index} className="pl-0 basis-full">
                            <div className="project-slide grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 md:gap-[60px] box-border items-stretch px-5 md:px-[60px]">
                                {/* Column 1: Middle Panel */}
                                <div className="project-middle-panel flex flex-col justify-start">
                                    <div 
                                        className="project-logo-box w-24 h-24 md:w-[140px] md:h-[140px] flex items-center justify-center p-[15px] rounded-xl mb-[20px] md:mb-[30px] transition-transform duration-300 hover:scale-105"
                                        style={{ backgroundColor: project.logoColor }}
                                    >
                                        <span className="text-white font-black text-xl md:text-2xl uppercase">{project.name}</span>
                                    </div>
                                    <h3 className="project-name font-['Soliden-Bold'] text-5xl md:text-[5rem] text-primary leading-none mb-5 uppercase">{project.name}</h3>
                                    
                                    <div className="project-meta flex flex-wrap gap-3 md:gap-5 font-['Soliden'] text-sm md:text-[1.1rem] text-primary font-medium tracking-[1px] mb-10 md:mb-20">
                                        {project.meta.map((m, i) => <span key={i}>{m}</span>)}
                                    </div>

                                    <div className="project-details-bottom max-w-full md:max-w-[400px]">
                                        <p className="project-desc text-[0.9rem] leading-[1.5] text-[#333] mb-[30px]">{project.desc}</p>
                                        <div className="flex items-center gap-4">
                                            <a href="#" className="btn-cta">
                                                <span className="btn-text">Explore Project</span>
                                                <span className="btn-icon">
                                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
                                                </span>
                                            </a>
                                            <div className="flex gap-2">
                                                <CarouselPrevious className="static translate-y-0 translate-x-0 size-10 rounded-full border border-primary/30 bg-transparent text-primary hover:bg-primary hover:text-white" />
                                                <CarouselNext className="static translate-y-0 translate-x-0 size-10 rounded-full border border-primary/30 bg-transparent text-primary hover:bg-primary hover:text-white" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Column 2: Right Panel (Image) */}
                                <div className="project-image-box relative self-stretch rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.1)] min-h-[250px] md:min-h-[400px]">
                                    <img src={project.img} alt={project.name} className="absolute inset-0 w-full h-full object-cover" />
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    )
}
