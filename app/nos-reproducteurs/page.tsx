import { TeckelIcon } from "@/components/teckel-icon"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FAQSection } from "@/components/faq"
import { faqReproducteurs } from "@/lib/faq-data"
import { Dna, PawPrint, Ruler, Weight } from "lucide-react"
import { generateBreadcrumbSchema, generateFAQSchema, generateWebPageSchema } from "@/lib/schema-generators"
import ImageCarousel from "@/components/client/carousel/ImageCarousel"
import type { Metadata } from "next"
import { pageCopy, pageMetadata, returnLastmod, siteConfig } from "@/lib/seo-config"
import { convertFAQsToSchema } from "@/lib/faq-utils"
import Link from "next/link"

export const metadata: Metadata = {
    title: pageMetadata.reproductors.title,
    description: pageMetadata.reproductors.description,
    keywords: pageMetadata.reproductors.keywords,
    openGraph: {
        title: pageMetadata.reproductors.title,
        description: pageMetadata.reproductors.description,
        url: `${siteConfig.siteUrl}/nos-reproducteurs`,
        images: [{ url: `${siteConfig.siteUrl}${siteConfig.ogImage}` }],
    },
    alternates: {
        canonical: `${siteConfig.siteUrl}/nos-reproducteurs`,
    },
}

const robeDetails = {
    "Chocolat et tan": "Base brun chocolat avec des marques feu.",
    Arlequin: "Motif marbré qui alterne des zones claires et foncées.",
    Chocolat: "Robe à base brun chocolat.",
    "Arlequin chocolat": "Base brun chocolat avec des plages plus claires qui forment le motif arlequin.",
}

type Puppy = {
    name: string
    coat?: string
    dnaTestStatus: "completed" | "pending"
    color: keyof typeof robeDetails
    weight?: string
    size: string
    ruler: string
    description: string
    highlights: string[]
    images: string[]
}

const puppies: Puppy[] = [
    {
        name: "MILO",
        coat: "Pedigree FCI",
        dnaTestStatus: "completed",
        color: "Chocolat et tan",
        size: "Kaninchen",
        ruler: "Poils : ras",
        weight: "3,5 kg",
        description:
            "Milo est un petit chien joyeux et avenant, au tempérament équilibré et très affectueux. Joueur et toujours de bonne humeur, il est aussi un véritable pot de colle, proche de l'humain et très câlin. Doté d'un excellent rappel, il est agréable à vivre au quotidien et crée facilement des liens forts avec sa famille.",
        highlights: ["Mâle", "Joyeux et avenant", "Câlin"],
        images: [
            "milo-stand-up-grass.webp",
            "milo-stand-up-tree.webp",
            "milo-stand.webp",
        ],
    },
    {
        name: "PEARL",
        coat: "Pedigree FCI",
        dnaTestStatus: "completed",
        color: "Arlequin",
        ruler: "Poils : ras",
        size: "Kaninchen",
        weight: "3 kg",
        description:
            "Pearl est une petite chienne avec une grande personnalité : au tempérament doux et équilibré. Affectueuse et proche de l'humain, elle apprécie les moments de tendresse tout autant que les instants de jeu. Elle est fusionnelle avec nous et parfois un peu exclusive tant elle aime que l'attention soit portée sur elle et nous le rend bien ! Attentive et agréable à vivre, Pearl séduit par sa sensibilité, sa douceur et son lien naturel avec sa famille.",
        highlights: [
            "Femelle",
            "Douce et affectueuse",
            "Tempérament équilibré",
            "Très proche de l'humain",
        ],
        images: [
            "pearl-right-grass.webp",
            "pearl-right.webp",
            "pearl-left-grass.webp",
        ],
    },
    {
        name: "MILKY",
        coat: "Pedigree FCI",
        dnaTestStatus: "completed",
        color: "Arlequin",
        ruler: "Poils : ras",
        size: "Kaninchen",
        weight: "3,2 kg",
        description:
            "Milky séduit immédiatement par son regard unique et sa grande douceur. C'est une chienne pacifique, respectueuse avec un caractère très facile à éduquer. Chienne sensible et affectueuse, elle est proche de l'humain et agréable à vivre au quotidien. Un petit cœur délicat, tout en finesse et en tendresse.",
        highlights: ["Femelle", "Douce et sensible",
            "Caractère pacifique",
            "Facile à éduquer",],
        images: [
            "milky-left-smile.webp",
            "milky-left-grass.webp",
            "milky-head-up.webp",
        ],
    },
    {
        name: "ROSE",
        coat: "Pedigree FCI",
        dnaTestStatus: "completed",
        color: "Arlequin",
        ruler: "Poils : ras",
        size: "Nain",
        weight: "3,8 kg",
        description:
            "Rose est une petite chienne arlequin au regard expressif et au tempérament doux. Affectueuse et proche de l'humain, elle allie la délicatesse de son format nain à une robe arlequin rare et lumineuse. Une nouvelle perle qui rejoint le cœur de notre élevage.",
        highlights: [
            "Femelle",
            "Robe arlequin rare",
            "Douce et affectueuse",
            "Proche de l'humain",
        ],
        images: [
            "rose-femelle-teckel-naine.webp",
            "rose-femelle-teckel-naine-couchee.webp",
            "rose-femelle-teckel-naine-au-soleil.webp",
        ],
    },
    {
        name: "BANOFFEE",
        coat: "Pedigree LOF",
        dnaTestStatus: "completed",
        color: "Arlequin",
        size: "Kaninchen",
        ruler: "Poils : ras",
        description: "Banoffee est une petite teckel kaninchen arlequin à poil ras, encore en pleine croissance. Curieuse et joueuse, elle découvre le monde avec entrain et une touche de malice. Douce et attentive, elle aime les moments de complicité autant que les petites aventures du quotidien. Son regard expressif et sa personnalité pétillante en font une jeune chienne attachante, que nous prenons plaisir à voir grandir au sein de l’élevage.",
        highlights: ["Femelle", "En cours de croissance", "Curieuse", "Joueuse", "Douce et attentive"],
        images: [
            "banoffee-teckel-kaninchen-arlequin-1.webp",
            "banoffee-teckel-kaninchen-arlequin-2.webp",
        ],
    },
    {
        name: "COOKIE",
        coat: "Pedigree LOF",
        dnaTestStatus: "completed",
        color: "Chocolat",
        size: "Kaninchen",
        weight: "2,6 kg",
        ruler: "Poils : ras",
        description: "Cookie est une petite teckel kaninchen chocolat à poil ras, pleine de vie et de malice. Vive, joueuse et intelligente, elle aime explorer son environnement et partager des moments de complicité. Son regard expressif et son énergie pétillante lui donnent un charme bien à elle. Une petite présence joyeuse qui trouve sa place parmi nos reproductrices.",
        highlights: ["Femelle", "Kaninchen", "Chocolat", "Vive", "Joueuse", "Intelligente"],
        images: ["cookie-teckel-kaninchen-chocolat.webp"],
    },
    {
        name: "PRALIN",
        dnaTestStatus: "pending",
        color: "Chocolat",
        size: "Kaninchen",
        ruler: "Poils : ras",
        weight: "3,5 kg",
        description:
            "Pralin est un mâle teckel kaninchen chocolat à poil ras. Doux et délicat, il observe avec attention ce qui l’entoure. Sa curiosité le pousse à découvrir les nouveautés à son rythme, toujours avec calme.",
        highlights: ["Mâle", "Doux et délicat", "Curieux", "Calme"],
        images: [
            "pralin-teckel-kaninchen-chocolat-face.webp",
            "pralin-teckel-kaninchen-chocolat-profil.webp",
        ],
    },
    {
        name: "NASTASYA",
        dnaTestStatus: "pending",
        color: "Arlequin chocolat",
        size: "Kaninchen",
        ruler: "Poils : ras",
        description:
            "Nastasya est une petite teckel kaninchen arlequin chocolat au tempérament espiègle et affectueux. Vive et attentive, elle aime explorer et se prend vite au jeu. Une fois l’aventure terminée, elle apprécie de se blottir près de nous.",
        highlights: ["Femelle", "Espiègle", "Attentive", "Affectueuse"],
        images: [
            "nastasya-teckel-kaninchen-arlequin-chocolat-face.webp",
            "nastasya-teckel-kaninchen-arlequin-chocolat-profil.webp",
        ],
    },
    {
        name: "VANESSA",
        dnaTestStatus: "pending",
        color: "Arlequin chocolat",
        size: "Kaninchen",
        ruler: "Poils : ras",
        weight: "3,5 kg",
        description:
            "Vanessa est une femelle teckel kaninchen au tempérament enjoué et sociable. Elle va volontiers à la rencontre de ceux qui l’entourent et se laisse facilement entraîner dans un jeu. Elle apprécie aussi les moments tranquilles à nos côtés.",
        highlights: ["Femelle", "Enjouée", "Sociable"],
        images: ["vanessa-teckel-kaninchen-arlequin-chocolat.webp"],
    },
]



export default function NosChiotsPage() {
    // Schémas JSON-LD
    const pageUrl = siteConfig.pages.reproductors
    const breadcrumbId = `${siteConfig.siteUrl}${pageUrl}#breadcrumb`
    const faqId = `${siteConfig.siteUrl}${pageUrl}#faq`
    const breadcrumbSchema = generateBreadcrumbSchema([
        { name: "Accueil", url: "/" },
        { name: "Nos reproducteurs", url: siteConfig.pages.reproductors },
    ], breadcrumbId)
    const faqSchema = generateFAQSchema(
        convertFAQsToSchema(faqReproducteurs),
        faqId,
        `${siteConfig.siteUrl}#organization`,
    )
    const webPageSchema = generateWebPageSchema({
        url: pageUrl,
        name: pageMetadata.reproductors.title,
        description: pageMetadata.reproductors.description,
        breadcrumbId,
        mainEntityId: faqId,
        primaryImage: siteConfig.ogImage,
    })
    const lastMod = returnLastmod(pageUrl)


    return (
        <>
            {/* JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
            />

            <div className="py-16">
                <div className="container mx-auto my-12">
                    <section className="text-center space-y-4 mb-12">
                        <h1
                            className="text-xl md:text-3xl font-bold">{pageCopy.reproductors.h1}</h1>
                        <h2 className="text-xl md:text-2xl">La famille - Exotic Perle Teckel</h2>

                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            {pageCopy.reproductors.lead}
                        </p>

                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            Chaque mariage est soigneusement réfléchi et réalisé exclusivement au sein de notre élevage,
                            dans une démarche responsable visant à préserver la santé, l&apos;équilibre émotionnel
                            et le type propre aux teckels kaninchen rares et exotiques.
                        </p>

                        <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
                    </section>

                    <div className="grid gap-10">
                        {puppies.map((puppy, index) => (
                            <Card key={puppy.name} id={puppy.name.toLowerCase()} className="overflow-hidden bg-muted/30 scroll-mt-24">
                                <CardContent className="p-0">
                                    <div className={`grid md:grid-cols-2 gap-0 ${index % 2 === 1 ? "md:grid-flow-col-dense" : ""}`}>
                                        <figure className={`min-w-0 space-y-3 h-full ${index % 2 === 1 ? "md:order-2" : ""}`}>
                                            <div className="relative min-h-80 min-w-0 flex-1">
                                                <ImageCarousel images={puppy.images} alt={puppy.name} />
                                            </div>
                                            <figcaption className="px-4 text-center text-xs text-muted-foreground md:px-0">
                                                Galerie photo de {puppy.name}, reproducteur de l&apos;élevage Exotic Perle Teckel.
                                            </figcaption>
                                        </figure>
                                        <div className={`p-8 space-y-4 flex flex-col justify-center min-w-0 ${index % 2 === 1 ? "md:order-1" : ""}`}>
                                            {puppy.coat && (
                                                <Badge variant="secondary">
                                                    <PawPrint className="h-4 w-4 mr-1" />
                                                    {puppy.coat}
                                                </Badge>
                                            )}
                                            <div className="space-y-2">
                                                <h3 className="text-2xl font-bold">{puppy.name}</h3>
                                                <p className="text-muted-foreground">{puppy.description}</p>
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <TeckelIcon className="h-5 w-7 shrink-0 text-primary" />
                                                    <span>Gabarit : {puppy.size}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <Ruler className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                                    <span>{puppy.ruler}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <Weight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                                    <span>Poids adulte : {puppy.weight ?? "à préciser"}</span>
                                                </div>
                                            </div>
                                            <dl className="space-y-1 rounded-lg border border-primary/15 bg-background px-4 py-3 text-sm">
                                                <dt className="font-semibold">Couleur de la robe</dt>
                                                <dd>
                                                    <span className="font-medium">{puppy.color}</span>
                                                    <p className="text-muted-foreground">{robeDetails[puppy.color]}</p>
                                                </dd>
                                            </dl>
                                            <div className="flex items-start gap-3 rounded-lg border border-primary/15 bg-background px-4 py-3 text-sm">
                                                <Dna className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                                                <div>
                                                    {puppy.dnaTestStatus === "completed" ? (
                                                        <>
                                                            <p className="font-semibold">Tests ADN ANTAGENE réalisés</p>
                                                            <p className="text-muted-foreground">PRA CORD 1</p>
                                                        </>
                                                    ) : (
                                                        <p className="font-semibold">Test ADN en cours</p>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {puppy.highlights.map((item) => (
                                                    <Badge key={item} variant="secondary">
                                                        {item}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                        <Link
                            href="/nos-chiots"
                            className="bg-primary w-fit m-auto text-white hover:bg-primary/80 p-4 font-semibold inline-block dark:text-[#5b3a1a] rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                            Découvrir nos Chiots
                        </Link>
                    </div>

                    <FAQSection
                        title="FAQ race et sélection"
                        description="Formats, histoire et variétés de poil pour mieux comprendre nos teckels reproducteurs."
                        items={faqReproducteurs}
                    />
                    <div className="text-right text-xs text-muted-foreground mt-6">
                        Dernière mise à jour : {lastMod}
                    </div>
                </div>
            </div>
        </>
    )
}
